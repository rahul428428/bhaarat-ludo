// pages/api/challenge/all.js

import { connectToDatabase } from "src/database/db";

export default async function handler(req, res) {
    if (req.method === 'GET') {
        
        const connection = await connectToDatabase();

        try {
            const [activeChallenges] = await connection.execute(
                `SELECT * FROM Challenges WHERE status = 'active' `
            );

            res.status(200).json(activeChallenges);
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
