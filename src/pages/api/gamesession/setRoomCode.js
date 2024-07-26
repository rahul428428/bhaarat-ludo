// pages/api/gamesession/setRoomCode.js

import { connectToDatabase } from "src/database/db";
import authMiddleware from "src/utils/authMiddleware";
import { getUserByPhoneNumber } from "src/utils/securityutils";

export default authMiddleware(async function handler(req, res) {
  if (req.method === 'POST') {
    const { roomcode, challengeId, phone_number } = req.body;

    const connection = await connectToDatabase();

    try {
      // Validate request body
      if (!roomcode || !challengeId || !phone_number) {
        return res.status(400).json({ message: 'Missing required fields' });
      }

      // Get the user by phone number
      const user = await getUserByPhoneNumber(phone_number);

      if (!user) {
        return res.status(404).json({ message: 'User not found' });
      }

      const userId = user.user_id;

      // Check if the user is the creator of the game session
      const [sessions] = await connection.execute(
        `SELECT creator_id FROM GameSessions WHERE challenge_id = ?`,
        [challengeId]
      );

      if (sessions.length === 0) {
        return res.status(404).json({ message: 'Game session not found' });
      }

      const { creator_id } = sessions[0];

      if (creator_id !== userId) {
        return res.status(403).json({ message: 'User is not the creator of the game session' });
      }

      // Check if the room code has already been updated
      const [rows] = await connection.execute(
        'SELECT room_code FROM GameSessions WHERE challenge_id = ?',
        [challengeId]
      );

      if (rows[0].room_code) {
        return res.status(403).json({ message: 'Room code already updated' });
      }

      // Update the room code
      await connection.execute(
        'UPDATE GameSessions SET room_code = ? WHERE challenge_id = ?',
        [roomcode, challengeId]
      );

      // Emit event using socket.io
      res.socket.server.io.emit('roomCodeUpdated', { challengeId, roomcode });

      res.status(200).json({ message: 'Room code updated successfully' });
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
