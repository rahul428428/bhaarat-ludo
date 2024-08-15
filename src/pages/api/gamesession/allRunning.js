// pages/api/gamesession/allRunning.js

import { connectToDatabase } from "src/database/db";

export default async function handler(req, res) {
    if (req.method === 'GET') {
        
        const connection = await connectToDatabase();

        try {
            const [GameSessions] = await connection.execute(
                `SELECT * 
                 FROM GameSessions
                 WHERE 
                 (session_status = ? AND creator_id IS NOT NULL AND opponent_id IS NOT NULL)
                 OR 
                 (created_at >= NOW() - INTERVAL 190 MINUTE AND creator_id IS NULL AND opponent_id IS NULL);`,
                ['pending']  // The only parameter in the query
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
}
