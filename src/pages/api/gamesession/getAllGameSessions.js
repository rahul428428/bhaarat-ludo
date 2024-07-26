// pages/api/gamesession/getAllGameSessions.js

import { connectToDatabase } from "src/database/db";
import authMiddleware from "src/utils/authMiddleware";

export default authMiddleware(async function handler(req, res) {
    if (req.method === 'GET') {

        const { userId } = req.query;
        const connection = await connectToDatabase();

        try {
            const [GameSessions] = await connection.execute(
                `SELECT session_id, challenge_id, creator_id, opponent_id, creator_username, opponent_username, session_status, winner_id, fee, prize, created_at 
                 FROM GameSessions 
                 WHERE (creator_id = ? OR opponent_id = ?) 
                 AND (session_status = 'completed' OR session_status = 'cancelled') 
                 ORDER BY created_at DESC;`,
                [userId, userId]
            );

            res.status(200).json(GameSessions);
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
