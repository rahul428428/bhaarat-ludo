// pages/api/paymeny/create_order.js

import { connectToDatabase } from "src/database/db";
import axios from 'axios';
import { getUserByUserId } from "src/utils/securityutils";
import authMiddleware from "src/utils/authMiddleware";
import  uniqid from "uniqid"

export default authMiddleware ( async function handler(req, res) {
    if (req.method === 'POST') {
        
        const {
            Amount, phone_number,  user_id
        } = req.body;
        
        const user = await getUserByUserId(user_id);

        
        const customer_mobile = phone_number.toString();
        const p_info = user.role.toString();
        const customer_name = phone_number.toString() ;
        const customer_email = phone_number.toString() + "@gmail.com";
        const key = "0d24914b-d616-48c3-ae92-7bb8788097d8";
        const amount = Amount.toString();
        const udf1 = user_id.toString();
        const udf2 =phone_number.toString();
        const udf3 =phone_number.toString();
        
        const client_txn_id =  uniqid().toString(); ;
        const redirect_url = "https://bhaaratludo.com/wallet" ;
        
        const connection = await connectToDatabase();

        // Check if the user has an active challenge
        const [existingGameSession] = await connection.execute(
            `SELECT * FROM GameSessions WHERE (creator_id = ${user_id} OR opponent_id = ${user_id}) AND (session_status = 'pending' OR session_status = 'dispute' )  `
          );

          if (existingGameSession.length > 0) {
            return res.status(400).json({ message: 'Please Update your active game first' });
          }

        try {
            // Validate request body
            if (!client_txn_id || !amount || !customer_mobile || !redirect_url) {
                return res.status(400).json({ message: 'Missing required fields' });
            }
           
            
            const orderData = {
                key,
                client_txn_id,
                amount,
                p_info,
                customer_name,
                customer_email,
                customer_mobile ,
                redirect_url,
                udf1,
                udf2,
                udf3
            };
           
            
            const response = await axios.post('https://api.ekqr.in/api/create_order', orderData);
            const { data } = response;
            console.log('Response from gateway',customer_email);
            if (data.status) {
                
                // Insert order into the database
              const [result] =  await connection.execute( 'INSERT INTO orders (client_txn_id, amount, p_info, customer_name, customer_email, customer_mobile, redirect_url, udf1, udf2, udf3) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)', [client_txn_id, amount, p_info, customer_name, customer_email, customer_mobile, redirect_url, udf1, udf2, udf3]);
                
                // Insert payment response into the database
                await connection.execute(
                    'INSERT INTO payment_responses ( data, status, msg) VALUES (?, ?, ?)', [ data.data, data.status, data.msg]
                );
                console.log('Response from gateway',data.data);

                res.status(200).json(data);
            } else {
                res.status(400).json({ status: false, msg: 'Order creation failed' });
            }
        } catch (error) {
            res.status(500).json({ message: "falied to create order pay"});
        } finally {
            connection.end(); // Close the connection after executing the query
        }
    } else {
        res.setHeader('Allow', ['POST']);
        res.status(405).end(`Method ${req.method} Not Allowed`);
    }
});
