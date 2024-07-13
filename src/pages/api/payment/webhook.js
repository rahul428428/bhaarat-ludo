import { connectToDatabase } from "src/database/db";
import { parse } from 'querystring';

export const config = {
    api: {
      bodyParser: false, // Disable Next.js's default body parser
    },
  };

export default async function handler(req, res) {
    if (req.method === 'POST') {

        
        
        let body = '';
        
        req.on('data', chunk => {
            body += chunk.toString();
        });

        req.on('end', async () => {
            
            const {
                amount, client_txn_id, createdAt, customer_email, customer_mobile, customer_name, customer_vpa,
                id, p_info, redirect_url, remark, status, txnAt, udf1, udf2, udf3, upi_txn_id
            } = parse(body);

            const connection = await connectToDatabase();
        
            

            try {
                // Validate required fields
                // if (!client_txn_id || !amount || !createdAt || !customer_email || !customer_mobile || !customer_name || !id || !p_info || !redirect_url || !status || !txnAt) {
                //     return res.status(400).json({ message: 'Missing required fields' });
                // }
                
                console.log("entered web hook api",client_txn_id, amount, createdAt, customer_email, customer_mobile, customer_name, customer_vpa, id, p_info, redirect_url, remark, status, txnAt, udf1, udf2, udf3, upi_txn_id);

                // Start transaction
                await connection.beginTransaction();

                // Insert webhook data into the database
                await connection.execute(
                    `INSERT INTO webhooks (client_txn_id, amount, createdAt, customer_email, customer_mobile, customer_name, customer_vpa, id, p_info, redirect_url, remark, status, txnAt, udf1, udf2, udf3, upi_txn_id)
                     VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
                    [
                        client_txn_id, amount, createdAt, customer_email, customer_mobile, customer_name, customer_vpa,
                        id, p_info, redirect_url, remark, status, txnAt, udf1, udf2, udf3, upi_txn_id
                    ]
                );

               // Update wallet balance of user  based on webhook response
               if(status == "success"){
                   await connection.execute(
                      `UPDATE Users SET wallet_balance = wallet_balance + ${amount} WHERE user_id = ${udf1} ?`
                   );
                   await connection.execute(
                      `UPDATE  upi_transaction_id = ${upi_txn_id} , transactions SET amout =  ${amount} , status = "completed", transaction_type = "deposit" WHERE user_id = ${udf1} ?`
                   );
               } 
                 // Commit transaction
                await connection.commit(); 
                res.status(200).send('Webhook received');
            } catch (error) {
                await connection.rollback();
                res.status(500).json({ message: error.message });
            } finally {
                connection.end(); // Close the connection after executing the query
            }
        });
    } else {
        res.setHeader('Allow', ['POST']);
        res.status(405).end(`Method ${req.method} Not Allowed`);
    }
};