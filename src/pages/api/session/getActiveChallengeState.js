// pages/api/session/getActiveChallengeState.js

import { connectToDatabase } from "src/database/db";
import authMiddleware from "src/utils/authMiddleware";

export default authMiddleware(async function handler(req, res) { 
  if (req.method === 'GET') {
    const {userId} = req.query;

    const connection = await connectToDatabase();

    try {
      const [results] = await connection.execute(
        `SELECT active_challenge_id, is_accepted FROM UserSessions WHERE user_id = ?`,
        [userId]
      );

      if (results.length > 0) {
        res.status(200).json({
          activeChallengeId: results[0].active_challenge_id,
          isAccepted: results[0].is_accepted,
        });
      } else {
        res.status(404).json({ message: 'User not found' });
      }
    } catch (error) {
      res.status(500).json({ message: error.message });
    } finally {
      connection.end();
    }
  } else {
    res.setHeader('Allow', ['GET']);
    res.status(405).end(`Method ${req.method} Not Allowed`);
  }
});
