// pages/api/payment/updateWithdrawalRequest.js

import { connectToDatabase } from "src/database/db";  
import authAdminMiddleware from "src/utils/authAdminMiddleware";



export default authAdminMiddleware ( async function handler(req, res) {
         if (req.method === 'POST') {
            const {userId} = req.query;
             const { transactionId , UTRID } = req.body;

              // Validate request body
            if (!transactionId || !UTRID || !userId ) {
                return res.status(400).json({ message: 'Missing required fields' });
            }

             const connection = await connectToDatabase();

             const [WithdrawTransaction] = await connection.execute(`SELECT * FROM Transactions where id =  ?  AND status = 'completed' ` ,
                [transactionId]
             );
             
              

             if(WithdrawTransaction.length>0){
                return res.status(400).json({ message: 'You have already updated this withdrawal request' });
             }
            
              
             if (UTRID.includes('.')) {
                return res.status(400).json({ message: 'Invalid UTR NO.' });
            }
             
             try {
     
                 // Insert the new withdrawal transaction
                 const [result] = await connection.execute(`Update  Transactions  set upi_transaction_id = ? , status ='completed' WHERE id = ? ` ,
                 [UTRID,transactionId]
                 );
                 
                 res.status(201).json( "Withdrawal Request Updated Successfully" );
             } catch (error) {
                 res.status(500).json({ message: error.message });
             } finally {
                 connection.end(); // Close the connection after executing the query
             }
         } else {
             res.setHeader('Allow', ['POST']);
             res.status(405).end(`Method ${req.method} Not Allowed`);
         }
     });