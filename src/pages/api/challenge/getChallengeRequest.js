// pages/api/challenge/getChallengeRequest.js

import { connectToDatabase } from "src/database/db";
 

export default async function handler(req, res) {
  if (req.method === 'GET') {
    const { challenge_id } = req.query;

    const connection = await connectToDatabase();

    try {
      // Validate request query
      if (!challenge_id) {
        return res.status(400).json({ message: 'Missing required challenge_id' });
      }

      // Get the game session by challenge_id
      const [challengeRequest] = await connection.execute(
        'SELECT * FROM ChallengeRequest WHERE challenge_id = ?',
        [challenge_id]
      );

      if (challengeRequest.length === 0) {
        return res.status(404).json({ message: 'Challenge Request is not found' });
      }

      res.status(200).json(challengeRequest[0]);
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
