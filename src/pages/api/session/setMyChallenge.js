// pages/api/session/setMyChallenge.js

import { connectToDatabase } from "src/database/db";
import authMiddleware from "src/utils/authMiddleware";

export default authMiddleware(async function handler(req, res) {
  if (req.method === 'POST') {
    const { challenge } = req.body;
    const {userId} = req.query;

    const connection = await connectToDatabase();

    try {
      await connection.execute(
        `UPDATE UserSessions SET mychallenge = ?  WHERE user_id = ?`,
        [challenge, userId]
      );

      res.status(200).json({ message: 'mychallenge state updated successfully' });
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
