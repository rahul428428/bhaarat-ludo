// pages/api/challenge/delete.js

import { connectToDatabase } from "src/database/db";
import authMiddleware from "src/utils/authMiddleware";
      

export default authMiddleware( async function handler(req, res) {
           const { creator_id } = req.query;
       
           if (req.method === 'POST') {
               
               const connection = await connectToDatabase();
       
               try {
                   if (!creator_id) {
                       return res.status(400).json({ message: 'Creator ID is required' });
                   }
       
       
                   // Check if the active challenge exists for the specified creator_id
                   const [existingChallenge] = await connection.execute(
                       `SELECT * FROM Challenges WHERE creator_id = ${creator_id} AND status = 'active' ` );
       
                   if (existingChallenge.length === 0) {
                       return res.status(404).json({ message: 'Challenge not found for the specified creator_id' });
                   }
       
                   // Delete the challenge
                   await connection.execute(
                       `DELETE FROM Challenges WHERE creator_id = ${creator_id} AND status = 'active' `);

                       await connection.execute(
                        `UPDATE UserSessions SET myopponent = NULL WHERE user_id = ?`,
                        [creator_id]
                      );
                   
                   // Emit the deleteChallenge event
                   if (res.socket.server.io) {
                    console.log(`Emitting deleteChallenge event for creator_id  :  ${creator_id} and challenge id : ${existingChallenge[0].challenge_id} `);
                    res.socket.server.io.emit('deleteChallenge', { creator_id , challenge_id : existingChallenge[0].challenge_id }); // Emit delete event
                   }

                   // Notify clients of the updated challenges
                   if (res.socket.server.notifyChallengeUpdate) {
                     res.socket.server.notifyChallengeUpdate();
                   }

                   res.status(200).json({ message: 'Challenge deleted successfully' });
               } catch (error) {
                   res.status(500).json({ message: error.message });
               } finally {
                   connection.end(); // Close the connection after executing the query
               }
           
           } else {
               res.setHeader('Allow', ['DELETE']);
               res.status(405).end(`Method ${req.method} Not Allowed`);
           }
       });
       