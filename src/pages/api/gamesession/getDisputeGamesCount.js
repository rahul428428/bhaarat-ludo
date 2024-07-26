// pages/api/gamesession/getDisputeGamesCount.js

import { connectToDatabase } from "src/database/db";
import authAdminMiddleware from "src/utils/authAdminMiddleware";
 

export default authAdminMiddleware( async function handler(req, res) {
    if (req.method === 'GET') {

        const connection = await connectToDatabase();

        try {
            const [GameSessions] = await connection.execute(
                `SELECT gs.*, 
                        u1.phone_number AS creator_mobile, 
                        u2.phone_number AS opponent_mobile 
                 FROM GameSessions gs
                 JOIN Users u1 ON gs.creator_id = u1.user_id
                 JOIN Users u2 ON gs.opponent_id = u2.user_id
                 WHERE gs.session_status = ?`,
                ['dispute']
            );
           const count = GameSessions.length;
            res.status(200).json(count);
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