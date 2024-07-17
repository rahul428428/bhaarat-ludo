// pages/api/challenge/create.js

import { connectToDatabase } from "src/database/db";  
import authMiddleware from "src/utils/authMiddleware";
import { getUserByUserId } from "src/utils/securityutils";


export default authMiddleware( async function handler(req, res) {
         if (req.method === 'POST') {
             const { creator_id, creator_username, entry_fee, prize_money  } = req.body;

             const connection = await connectToDatabase();

             const user = await getUserByUserId(creator_id);

             const [challengeRequest] = await connection.execute(`SELECT * FROM ChallengeRequest where requesting_user_id =  ${creator_id} AND status = 'pending' `);
             
             if(challengeRequest.length>0){
                return res.status(400).json({ message: 'Please cancel your challenge request' });
             }

             if(user.wallet_balance + user.withdrawal_balance < entry_fee){
                return res.status(400).json({ message: 'You do not have sufficient Balance' });
             } 
            
            // check if the creator already created the match then dont allow to delete request
            const [GameSessions] = await connection.execute(`SELECT * FROM GameSessions where creator_id = ${creator_id} OR opponent_id = '${creator_id}'  AND session_status = 'pending' `);
        
            if(GameSessions.length>0){
               return res.status(400).json({ message: 'You have an active match'});
            }
 
             
             try {
     
                 // Check if the user has an active challenge
                 const [existingChallenge] = await connection.execute(
                     `SELECT * FROM Challenges WHERE creator_id = ${creator_id} AND status = 'active' `
                 );

                 if (existingChallenge.length > 0) {
                     return res.status(400).json({ message: 'User already has an active challenge' });
                 }
     
                 // Insert the new challenge
                 const [result] = await connection.execute(
                     'INSERT INTO Challenges (creator_id, creator_username, entry_fee, prize_money) VALUES (?, ?, ?, ?)',
                     [creator_id, creator_username, entry_fee, prize_money]
                 );
     
                 const insertedChallengeId = result.insertId;

                 const newChallenge = {
                    challenge_id: insertedChallengeId,
                    creator_id,
                    creator_username,
                    entry_fee,
                    prize_money,
                    status: 'active',
                  };
            
                 res.socket.server.io.emit('newChallenge', newChallenge); // Emit event

                 // Notify clients of the updated challenges
                 if (res.socket.server.notifyChallengeUpdate) {
                   res.socket.server.notifyChallengeUpdate();
                 }
                 
                 res.status(201).json( newChallenge );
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