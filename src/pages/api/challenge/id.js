// pages/api/challenge/id.js
import { connectToDatabase } from "src/database/db";

export default async function handler(req, res) {
    const { creator_id } = req.query;

    if (req.method === 'GET') {
        
        const connection = await connectToDatabase();

        try {
            if (!creator_id) {
                return res.status(400).json({ message: 'Creator ID is required' });
            }

            // Retrieve the active challenge by creator_id
            const [activeChallenge] = await connection.execute(
                'SELECT * FROM Challenges WHERE creator_id = ? AND status = "active"',
                [creator_id]
            );

            if (activeChallenge.length === 0) {
                return res.status(404).json({ message: 'Active challenge not found for the specified creator_id' });
            }

            res.status(200).json(activeChallenge);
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
