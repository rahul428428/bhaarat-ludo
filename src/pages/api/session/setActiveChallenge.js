// pages/api/session/setActiveChallenge.js

import { connectToDatabase } from "src/database/db";
import authMiddleware from "src/utils/authMiddleware";

export default authMiddleware(async function handler(req, res) {
  if (req.method === 'POST') {
    const { active_challenge_id , userId } = req.body;
    
    const connection = await connectToDatabase();

    try {
      // Update the user's session with the active challenge ID
      const [result] = await connection.execute(
        `UPDATE UserSessions SET active_challenge_id = ? WHERE user_id = ?`,
        [active_challenge_id, userId]
      );

      res.status(200).json({ message: 'Active challenge updated successfully' });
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
