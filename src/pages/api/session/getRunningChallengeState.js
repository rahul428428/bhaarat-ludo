// pages/api/session/getRunningChallengeState.js

import { connectToDatabase } from "src/database/db";
import authMiddleware from "src/utils/authMiddleware";

export default authMiddleware(async function handler(req, res) {
  if (req.method === 'GET') {
    const {userId} =  req.query;

    const connection = await connectToDatabase();
     
    var challenge;
    try {
     const [result] =  await connection.execute(
        `SELECT running_challenge_id FROM UserSessions  WHERE user_id = ?`,
        [userId]
      );
    
    const challengeId = result[0].running_challenge_id;
      
          
    [challenge] = await  connection.execute(
        `SELECT challenge_id,creator_id,opponent_id,creator_username,opponent_username,creator_avatar,opponent_avatar,fee,prize FROM GameSessions  WHERE challenge_id = ?`,
        [challengeId]
      );

      res.status(200).json(challenge[0]);
    } catch (error) {
      res.status(500).json({ message: error.message },"error fetching runn chalenge");
    } finally {
      connection.end();
    }
  } else {
    res.setHeader('Allow', ['POST']);
    res.status(405).end(`Method ${req.method} Not Allowed`);
  }
});
