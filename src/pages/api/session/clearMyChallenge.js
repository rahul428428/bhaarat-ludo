// pages/api/session/clearMyChallenge.js

import { connectToDatabase } from "src/database/db";
import authMiddleware from "src/utils/authMiddleware";

export default authMiddleware(async function handler(req, res) {
  if (req.method === 'POST') {
    const {userId} = req.query;
    const connection = await connectToDatabase();
 
    try {
      await connection.execute(
        `UPDATE UserSessions SET mychallenge = NULL WHERE user_id = ?`,
        [userId]
      );

      res.status(200).json({ message: 'Mychallenge state cleared successfully' });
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
