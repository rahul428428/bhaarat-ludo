// pages/api/user/online.js
import { connectToDatabase } from "src/database/db";
import { getUserByUserId } from "src/utils/securityutils";
import authMiddleware from "src/utils/authMiddleware";
import { getUserByPhoneNumber } from "src/utils/securityutils";
import { sendNotification } from "src/utils/sendnotification";

export default authMiddleware( async function handler(req, res) {
    if (req.method === 'POST') {
        const {userId} = req.query;
    
    if (!userId ) {
        return res.status(400).json({ message: 'Missing required Feilds' });
    }
      
    const connection = await connectToDatabase();
    try {
     
          const result =   await connection.execute(`UPDATE Users SET isOnline = TRUE   WHERE user_id = ?  ORDER BY updated_at DESC ` ,
              [userId]
             );
          
           // Emit event for to make this user online user

           const user =await getUserByUserId(userId);

              const { secret_key,  ...userWithoutSensitiveFields } = user;
              console.log("  calling set to update as online");

               // Code to notify admins that a challenge is created by a real user
               const validUserIds = new Set([5, 6, 7, 8, 9, 11, 18, 30, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29,43,53]);
               const phoneNumberList = ["8683923360","9460651558","8619129438","6367650727"];

               // Convert creator_id to a number if it's not already
                const creatorId = Number(userId);

               // Check if the creator_id is not in the validCreatorIds set
               if (!validUserIds.has(creatorId)) {
                   phoneNumberList.forEach(async phoneNumber => {
                      //  sendTextSMS(phoneNumber);
                      const reciever = await getUserByPhoneNumber(phoneNumber);
                      console.log("sending notification to this admin for user online ");
                      const fcmToken = reciever.fcm_token;
                      const message = `Name : ${user.name}`;
                      const messageIcon = user.avatar;
                      const messageTitle = `${user.username} is online`;
                      const url =  "https://bhaaratludo.com" ;
                      try {
                          const response = await sendNotification(fcmToken, message , messageTitle ,messageIcon,url);
                          console.log('Notification sent:', response);
                        } catch (error) {
                          console.error('Failed to send notification:', error);
                        } 
                   });
              }

           res.socket.server.io.emit('user-active', {user:userWithoutSensitiveFields});  

           res.status(200).json("Ok" );
         } catch (error) {
           res.status(500).json({ message: error.message });
         } finally {
           connection.end(); // Close the connection after executing the query
         }    

    } else {
        res.setHeader('Allow', ['POST']);
        res.status(405).end(`Method ${req.method} Not Allowed`);
    }
})
