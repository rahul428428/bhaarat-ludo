// pages/api/gamesession/getRoomCode.js

import { connectToDatabase } from "src/database/db";
import authMiddleware from "src/utils/authMiddleware";

export default async function handler(req, res) {
  if (req.method === 'GET') {
    const { challengeId } = req.query;

    if (!challengeId) {
      return res.status(400).json({ message: 'Missing challengeId' });
    }

    const connection = await connectToDatabase();

    try {
      // Fetch the room code for the given challengeId
      const [rows] = await connection.execute(
        'SELECT room_code FROM GameSessions WHERE challenge_id = ?',
        [challengeId]
      );

      if (rows.length === 0) {
        return res.status(404).json({ message: 'Challenge not found' });
      }

      res.status(200).json({ room_code: rows[0].room_code });
    } catch (error) {
      res.status(500).json({ message: error.message });
    } finally {
      connection.end(); // Close the connection after executing the query
    }
  } else {
    res.setHeader('Allow', ['GET']);
    res.status(405).end(`Method ${req.method} Not Allowed`);
  }
};
