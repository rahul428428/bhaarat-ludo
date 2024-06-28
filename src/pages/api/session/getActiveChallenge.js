// pages/api/session/getActiveChallenge.js

import { connectToDatabase } from "src/database/db";
import authMiddleware from "src/utils/authMiddleware";

export default authMiddleware(async function handler(req, res) {
  if (req.method === 'GET') {
    const {userId} = req.query;

    const connection = await connectToDatabase();

    try {
      // Get the active challenge ID from the user's session
      const [result] = await connection.execute(
        `SELECT active_challenge_id FROM UserSessions WHERE user_id = ?`,
        [userId]
      );

      if (result.length === 0) {
        return res.status(404).json({ message: 'No active challenge found' });
      }

      res.status(200).json({ active_challenge_id: result[0].active_challenge_id });
    } catch (error) {
      res.status(500).json({ message: error.message });
    } finally {
      connection.end(); // Close the connection after executing the query
    }
  } else {
    res.setHeader('Allow', ['GET']);
    res.status(405).end(`Method ${req.method} Not Allowed`);
  }
});
