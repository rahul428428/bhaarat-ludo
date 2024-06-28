// pages/api/challenge/accept.js

import { connectToDatabase } from "src/database/db";
import authMiddleware from "src/utils/authMiddleware";
import { getUserByPhoneNumber } from "src/utils/securityutils";

export default authMiddleware(async function handler(req, res) {
    if (req.method === 'POST') {
        const { phone_number,challengeId } = req.body;
        const user = await getUserByPhoneNumber(phone_number);
        const user_id = user.user_id;

        const connection = await connectToDatabase();
         
        try {
            // Update the challenge status to 'accepted'
            const [result] = await connection.execute(
                'UPDATE ChallengeRequest SET status = "accepted" WHERE challenge_id = ?',
                [challengeId]
            );

            const[sessionResult] = await connection.execute(
                'UPDATE UserSessions SET is_accepted = TRUE WHERE user_id = ?',
                [user_id]
            );

            if (result.affectedRows === 0 && sessionResult.affectedRows===0) {
                return res.status(404).json({ message: 'Challenge not found' });
            }

            const [updatedChallenge] = await connection.execute(
                `SELECT * FROM ChallengeRequest WHERE challenge_id = ${challengeId}  AND status ='pending' `,
            
            );

            const acceptedChallenge = updatedChallenge[0];

            const [gamesession] = await connection.execute(`SELECT * FROM GameSessions Where challenge_id = ${challengeId}`);

            const opponentId = gamesession[0].opponent_id;
        
            // update isAccepted true for oppponent user
           await connection.execute(
          `UPDATE UserSessions SET active_challenge_id = ?, is_accepted = ? WHERE user_id = ?`,
           [challengeId, true, opponentId]
           );
            
            

            // Emit event to notify the user
            res.socket.server.io.emit('challengeAccepted', { challengeId });

            res.status(200).json(acceptedChallenge);
        } catch (error) {
            res.status(500).json({ message: error.message });
        } finally {
            connection.end(); // Close the connection after executing the query
        }
    } else {
        res.setHeader('Allow', ['POST']);
        res.status(405).end(`Method ${req.method} Not Allowed`);
    }
});
