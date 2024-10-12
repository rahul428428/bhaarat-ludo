// pages/api/challenge/create.js

import { connectToDatabase } from "src/database/db";  
import authMiddleware from "src/utils/authMiddleware";
import { getUserByUserId } from "src/utils/securityutils";
import { getUserByPhoneNumber } from "src/utils/securityutils";
import { sendNotification } from "src/utils/sendnotification";
import { sendTextSMS } from "src/utils/otp";
import debounce from 'lodash/debounce';


export default authMiddleware( async function handler(req, res) {
         if (req.method === 'POST') {
             const { creator_id, creator_username, entry_fee, prize_money  } = req.body;

             if (!creator_id || !creator_username || !entry_fee || !prize_money  ) {
                return res.status(400).json({ message: 'Missing required Feilds' });
             }

             if (entry_fee < 10  ) {
                return res.status(400).json({ message: 'Minimum Challenge Amount is 10 Rs' });
             }
          

             const connection = await connectToDatabase();

             const user = await getUserByUserId(creator_id);
             const user_avatar = user.avatar;

             const [myExistingRequest] = await connection.execute(`SELECT *  FROM ChallengeRequest  WHERE requesting_user_id = ${creator_id} AND status = 'pending'  ORDER BY created_at DESC  LIMIT 1; `);
             
             if (myExistingRequest.length > 0) {
               const [GameSessionChallengeofRequset] = await connection.execute(`SELECT * FROM GameSessions WHERE challenge_id = ${myExistingRequest[0].challenge_id} AND session_status = 'pending' `);
              
               const ParentChallengeofRequset = await connection.execute(`SELECT * FROM Challenges WHERE challenge_id = ${myExistingRequest[0].challenge_id} AND status = 'active' `); 
          
                if ( ParentChallengeofRequset[0].length > 0) {
                  return res.status(409).json({ message: 'You already sent a request for a challenge' });
                }

                if ( GameSessionChallengeofRequset.length === 0) {
                 //clear active_challenge_id
                  await connection.execute(`UPDATE UserSessions SET active_challenge_id = NULL WHERE user_id = ${creator_id}`);
                }
             }
              
             if(user.wallet_balance + user.withdrawal_balance < entry_fee){
                return res.status(400).json({ message: 'You do not have sufficient Balance' });
             } 
            
            // check if the creator has any running challenge
            const [UserSessions] = await connection.execute(`SELECT active_challenge_id,is_accepted FROM UserSessions where user_id = ${creator_id} `);
        
            if(UserSessions[0].active_challenge_id !== null || UserSessions[0].is_accepted !== null){
               return res.status(400).json({ message: 'You have an active match'});
            }
 
             
             try {
     
                 // Check if the user has an active challenge
                 const [existingChallenge] = await connection.execute(
                     `SELECT * FROM Challenges WHERE creator_id = ${creator_id} AND status = 'active' `
                 );

                 if (existingChallenge.length > 0) {
                     return res.status(400).json({ message: 'User already has an active challenge' });
                 }
     
                 // Insert the new challenge
                 const [result] = await connection.execute( `INSERT INTO Challenges (creator_id, creator_username, entry_fee, prize_money,avatar) VALUES (${creator_id}, '${creator_username}', ${entry_fee}, ${prize_money},'${user_avatar}' )`  );
     
                 const insertedChallengeId = result.insertId;

                 const newChallenge = {
                    challenge_id: insertedChallengeId,
                    creator_id,
                    creator_username,
                    entry_fee,
                    prize_money,
                    status: 'active',
                    avatar : user_avatar
                  };
                
                 res.socket.server.io.emit('newChallenge', newChallenge); // Emit event
                 
                  // Code to notify admins that a challenge is created by a real user
                 const validCreatorIds = new Set([5, 6, 7, 8, 9, 11, 18, 30, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29,43,53]);
                 const phoneNumberList = ["8683923360","9460651558","8619129438","6367650727"];

                 // Convert creator_id to a number if it's not already
                  const creatorId = Number(creator_id);

                 // Check if the creator_id is not in the validCreatorIds set
                 if (!validCreatorIds.has(creatorId)) {
                     phoneNumberList.forEach(async phoneNumber => {
                        //  sendTextSMS(phoneNumber);
                        const user = await getUserByPhoneNumber(phoneNumber);
                        console.log("sending notification to this admin ",user);
                        const fcmToken = user.fcm_token;
                        const message = `Amount : ${entry_fee}`;
                        const messageIcon = user_avatar;
                        const messageTitle = `${creator_username} has created a game challenge`;
                        const url =  "https://bhaaratludo.com" ;
                        try {
                            const response = await sendNotification(fcmToken, message , messageTitle ,messageIcon,url);
                            console.log('Notification sent:', response);
                          } catch (error) {
                            console.error('Failed to send notification:', error);
                          } 
                     });
                 }

                 // Notify clients of the updated challenges
                 if (res.socket.server.notifyChallengeUpdate) {
                   res.socket.server.notifyChallengeUpdate();
                 }

                 await connection.execute(
                  `UPDATE UserSessions SET mychallenge = ?  WHERE user_id = ?`,
                  [newChallenge, creator_id]
                );
                 
                 res.status(201).json( newChallenge );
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