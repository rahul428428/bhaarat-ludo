// pages/api/user/totalbalance.js

import { connectToDatabase } from "src/database/db";
import authMiddleware from "src/utils/authMiddleware";
import { getUserByUserId } from "src/utils/securityutils";

export default authMiddleware( async function handler(req, res) {
  if (req.method === 'GET') {
    const { userId } = req.query;

    if (!userId) {
      return res.status(400).json({ message: 'Missing userId' });
    }

    const connection = await connectToDatabase();
    const user = await getUserByUserId(userId);
    const totalbal = user.wallet_balance < 0 ? user.withdrawal_balance : user.wallet_balance + user.withdrawal_balance;

    
    try {
      

      res.status(200).json({ totalbal: totalbal });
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
