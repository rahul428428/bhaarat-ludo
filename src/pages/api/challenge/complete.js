// pages/api/challenge/complete.js

import { connectToDatabase } from "src/database/db";
import authMiddleware from "src/utils/authMiddleware";
import { getUserByPhoneNumber } from "src/utils/securityutils";
import { getCreatorIdByChallengeId } from "src/utils/securityutils";

export default authMiddleware( async function handler(req, res) {
  if (req.method === 'POST') {
    const { challengeId , phone_number } = req.body;

    if (!challengeId) {
      return res.status(400).json({ message: 'Missing challenge ID' });
    }
    const user = await getUserByPhoneNumber(phone_number);
    const creator_id = await getCreatorIdByChallengeId(challengeId);

    

    const userId = user.user_id;
    
    const connection = await connectToDatabase();

    try {

      const [gamesession] =  await connection.execute(
        `SELECT * FROM GameSessions WHERE challenge_id = ?`,[challengeId]);
      
      const opponentId = gamesession[0].opponent_id;

      if(userId != opponentId){
        return res.status(400).json({message : 'You are  opponent of this challenge so you cannot complete the challenge'});
      }
 
      // Update the status of the challenge to 'completed'
      await connection.execute(
        `UPDATE Challenges 
         SET status = 'completed' 
         WHERE challenge_id = ?`,
        [challengeId]
      );

      res.status(200).json({ message: 'Challenge marked as completed' });
    } catch (error) {
      res.status(500).json({ message: error.message });
    } finally {
      connection.end();
    }
  } else {
    res.setHeader('Allow', ['POST']);
    res.status(405).end(`Method ${req.method} Not Allowed`);
  }
});
