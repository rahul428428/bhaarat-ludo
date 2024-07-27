// pages/api/user/onlineusers.js

import { connectToDatabase } from "src/database/db";
import authAdminMiddleware from "src/utils/authAdminMiddleware";

export default authAdminMiddleware( async function handler(req, res) {
    if (req.method === 'GET') {

        const {userId} = req.query;
    
        if (!userId ) {
            return res.status(400).json({ message: 'Missing required Feilds' });
        }
        
        const connection = await connectToDatabase();
         
        try {
            const [rows] = await connection.query('SELECT * FROM Users WHERE isOnline  = TRUE ');
            res.status(200).json(rows);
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
