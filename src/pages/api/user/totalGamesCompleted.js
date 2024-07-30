// pages/api/totalGamesCompleted.js

import { connectToDatabase } from "src/database/db";
import authMiddleware from "src/utils/authMiddleware";

export default authMiddleware( async function handler(req, res) {
  if (req.method === 'GET') {
    const { userId } = req.query;

    if (!userId) {
      return res.status(400).json({ error: 'Missing userId' });
    }

    try {
      const connection = await connectToDatabase();


      // Query to calculate the total prize won by the user
      const [totalPrizeResult] = await connection.execute(`
        SELECT SUM(prize) AS totalPrize
        FROM GameSessions
        WHERE winner_id = ? AND session_status IN ('completed', 'cancelled');
      `, [userId]);

      const totalPrize = totalPrizeResult[0]?.totalPrize || 0;

      // Query to get the total games played by the user
      const [totalGamesPlayedResult] = await connection.execute(`
        SELECT COUNT(*) AS totalGamesPlayed
        FROM GameSessions
        WHERE (creator_id = ? OR opponent_id = ?) AND session_status IN ('completed', 'cancelled');
      `, [userId, userId]);

      const totalGamesPlayed = totalGamesPlayedResult[0]?.totalGamesPlayed || 0;

      
      return res.status(200).json({  totalPrize, totalGamesPlayed });
    } catch (error) {
      console.error('Error fetching game data:', error);
      return res.status(500).json({ error: 'Internal Server Error' });
    } finally {
        connection.end(); // Close the connection after executing the query
    }    

  } else {
    return res.status(405).json({ error: 'Method Not Allowed' });
  }
});
