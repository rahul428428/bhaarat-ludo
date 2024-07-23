// pages/api/session/setRunningChallengeState.js

import { connectToDatabase } from "src/database/db";
import authMiddleware from "src/utils/authMiddleware";

export default authMiddleware(async function handler(req, res) {
  if (req.method === 'POST') {
    const { challengeId } = req.body;
    const {userId} =  req.query;

    const connection = await connectToDatabase();

    try {

      // Start a transaction
      await connection.beginTransaction();


      await connection.execute(
        `UPDATE UserSessions SET running_challenge_id = ? WHERE user_id = ?`,
        [challengeId, userId]
      );
     

      //this code logic now wrote here form frontened
      const [gamesession] =  await connection.execute(
        `SELECT * FROM GameSessions WHERE challenge_id = ?`,[challengeId]);
      
      const opponentId = gamesession[0].opponent_id;

      if(userId != opponentId){
        return res.status(400).json({message : 'You are  opponent of this challenge so you cannot complete the challenge'});
      }
 
      // Update the status of the challenge to 'completed'
      await connection.execute(
        `UPDATE Challenges  SET status = 'completed'  WHERE challenge_id = ${challengeId}`);

      // Emit the deleteChallenge event
      if (res.socket.server.io) {
          res.socket.server.io.emit('deleteChallenge', {  challenge_id : challengeId }); // Emit delete event
         }
      
      // Commit the transaction
      await connection.commit();

      res.status(200).json({ message: 'Running challenge state updated successfully' });
    } catch (error) {
      await connection.rollback();
      res.status(500).json({ message: error.message });
    } finally {
      connection.end();
    }
  } else {
    res.setHeader('Allow', ['POST']);
    res.status(405).end(`Method ${req.method} Not Allowed`);
  }
});
