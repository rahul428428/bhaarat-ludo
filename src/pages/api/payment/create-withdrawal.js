// pages/api/payment/create-withdrawal.js

import { connect } from "http2";
import { connectToDatabase } from "src/database/db";  
import authMiddleware from "src/utils/authMiddleware";
import { getUserByUserId } from "src/utils/securityutils";


export default authMiddleware( async function handler(req, res) {
         if (req.method === 'POST') {
            const {userId} = req.query;
             const { amount , upi_id } = req.body;
            
             // Validate request body
            if (!amount || !upi_id || !userId ) {
               return res.status(400).json({ message: 'Missing required fields' });
           }

             const connection = await connectToDatabase();

             // Start transaction
             await connection.beginTransaction();

             const user = await getUserByUserId(userId);
             
             // Check if the user has an active challenge
             const [existingChallenge] = await connection.execute(
               `SELECT * FROM Challenges WHERE creator_id = ${userId} AND status = 'active' `
             );

             if (existingChallenge.length > 0) {
               return res.status(400).json({ message: 'Please Cancel your challenge first' });
             }

           const [myExistingRequest] = await connection.execute(`SELECT *  FROM ChallengeRequest  WHERE requesting_user_id = ${userId} AND status = 'pending'  ORDER BY created_at DESC  LIMIT 1; `);
             
             if (myExistingRequest.length > 0) {
               
               const ParentChallengeofRequset = await connection.execute(`SELECT * FROM Challenges WHERE challenge_id = ${myExistingRequest[0].challenge_id} AND status = 'active' `); 
          
                if ( ParentChallengeofRequset[0].length > 0) {
                  return res.status(409).json({ message: 'Please Cancel your challenge Request first' });
                }
 
             }

             // Check if the user has an active challenge
             const [existingGameSession] = await connection.execute(
               `SELECT * FROM GameSessions WHERE (creator_id = ${userId} OR opponent_id = ${userId}) AND session_status = 'pending' OR session_status = 'dispute'  `
             );

             if (existingGameSession.length > 0) {
               return res.status(400).json({ message: 'Please Update your active game first' });
             }

             const [WithdrawTransaction] = await connection.execute(`SELECT * FROM Transactions where user_id = ? AND status = 'pending' `,
                [userId]
             );
             
             console.log("withdrawal transaction of the user :",user.user_id ,WithdrawTransaction)
            
                         
             if(!user.is_Verified){
                return res.status(400).json({ message: 'Please complete your kyc for withdrawals' });
             } 
              
            //  if( amount < 50){
            //     return res.status(400).json({ message: 'Minimum Withdrawal amount is 50 Rs' });
            //  } 

             if( amount > 20000){
                return res.status(400).json({ message: 'Maximum Withdrawal amount is 20000 Rs' });
             } 
             console.log("withdrawal transaction of the user :",amount.includes('.'))
             // Validate that amount is an integer
             if (amount.includes('.')) {
                return res.status(400).json({ message: 'Invalid amount' });
            }

             if(user.withdrawal_balance < amount){
                return res.status(400).json({ message: 'You do not have sufficient Balance' });
             } 

             if(WithdrawTransaction.length>0){
                return res.status(400).json({ message: 'You have an already pending withdrawal request' });
             }
 
             
             try {
     
                 // Insert the new withdrawal transaction
                 const [result] = await connection.execute(`INSERT INTO Transactions (user_id, upi_transaction_id, transaction_type, amount) VALUES (?, ?, ?, ?)`,
                    [userId,upi_id,'withdrawal',amount]
                 );
                 const [rest]  = await connection.execute(`Update Users set withdrawal_balance = withdrawal_balance - ? WHERE user_id = ? `,
                    [amount,userId]
                 )
                 // Commit transaction
                 await connection.commit();  
                 // Emit the event to all connected clients
                res.socket.server.io.emit('withdrawReqCreated');
                 res.status(201).json( "Withdrawal Request Sent Successfully" );
             } catch (error) {
               await connection.rollback();
                 res.status(500).json({ message: error.message });
             } finally {
                 connection.end(); // Close the connection after executing the query
             }
         } else {
             res.setHeader('Allow', ['POST']);
             res.status(405).end(`Method ${req.method} Not Allowed`);
         }
     });