// pages/api/payment/getWithdrawReqCount.js

import { connectToDatabase } from "src/database/db";
import authAdminMiddleware from "src/utils/authAdminMiddleware";
 

export default authAdminMiddleware( async function handler(req, res) {
    if (req.method === 'GET') {

        const connection = await connectToDatabase();

        try {
            const [Transactions] = await connection.execute(
                `SELECT ts.*, Users.name , Users.phone_number   FROM Transactions ts
                 JOIN Users  ON ts.user_id = Users.user_id
                 WHERE ts.status = 'pending' `
            );
            const count = Transactions.length;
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