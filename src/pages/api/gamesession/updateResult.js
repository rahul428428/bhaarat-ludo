// pages/api/gamesession/updateResult.js

import fs from 'fs';  
import path from 'path';
import formidable from 'formidable';
import { connectToDatabase } from 'src/database/db';
import authMiddleware from 'src/utils/authMiddleware';
import { PutObjectCommand, S3Client } from '@aws-sdk/client-s3'; // Import AWS SDK for S3

// Configure AWS S3 Client
const s3Client = new S3Client({
  endpoint: "https://bhaaratludov2.blr1.digitaloceanspaces.com", // Replace with your Space's endpoint
  forcePathStyle: false,
  region: "us-east-1", // Replace with your Space's region
  credentials: {
    accessKeyId: "DO00DHTFEEFWGBQLGC7N" , // Replace with your Spaces Access Key ID
    secretAccessKey: "b/rV7EucLLHLj1M/I8dmqJtOj7taxkxW4pFoF+7JPvM" // Replace with your Spaces Secret Access Key
  }
});


export const config = {
  api: {
    bodyParser: false, // Disallow body parsing, since we'll handle it ourselves
  },
};

// In-memory object to track ongoing requests
const ongoingRequests = new Map();

export default authMiddleware( async function handler(req, res){
  if (req.method !== 'POST') {
    return res.status(405).json({ message: 'Method not allowed' });
  } 

  const { userId } = req.query;
  console.log("userid who is updating result", userId);
  
  const form = formidable({
    
    keepExtensions: true,
    maxFileSize: 1.5 * 1024 * 1024, // 1.5MB in bytes
  });

  form.parse(req, async (err, fields, files) => {

    if (err) {
      if (err.code === 'LIMIT_FILE_SIZE') {
        return res.status(403).json({ message: 'The file size should be less than 1.5 MB.' });
      } else {
        console.error('Error parsing form:', err);
        return res.status(403).json({ message: 'The file size should be less than 1.5 MB' });
      }
    }
    
    const {challengeId, matchStatus, cancelReason} = fields;


    // Validate request body
      if (!challengeId || !matchStatus || !cancelReason ) {
        return res.status(400).json({ message: 'Missing required fields' });
      }
    
       
    const screenshot = files.screenshot ? files.screenshot[0] : null;
    var newScreenshotPath = null;
   
    if (screenshot !== null) {
      const fileContent = await fs.promises.readFile(screenshot.filepath);
      const params = {
        Bucket: "bhaaratludo", // Your Space name
        Key: `uploads/${screenshot.newFilename}`, // File path in the Space
        Body: fileContent,
        ACL: "public-read", // Define ACL permissions
        Metadata: {
          "x-amz-meta-my-key": "your-value"
        }
      };

      try {
        const data = await s3Client.send(new PutObjectCommand(params));
        newScreenshotPath = `https://bhaaratludov1.blr1.cdn.digitaloceanspaces.com/uploads/${screenshot.newFilename}`;
        console.log("Successfully uploaded object: " + newScreenshotPath);
      } catch (err) {
        console.log("Error uploading to Space", err);
        return res.status(500).json({ message: 'Error uploading file' });
      }
    }

    console.log('Fields:', fields);

    const connection = await connectToDatabase();

    const { userId } = req.query;
    console.log("userid who is updating result", userId);

    // Check if there's an ongoing request for this user
    if (ongoingRequests.has(userId)) {
     return res.status(429).json({ message: 'Request is already being processed' });
    }

    // Mark the request as ongoing for this user
    ongoingRequests.set(userId, true);


    try {
       
        // Get the game session by challenge_id
      const [gamesessionResults] = await connection.execute(
        `SELECT * FROM GameSessions WHERE challenge_id = ?`,
        [challengeId[0]]
      );
 
    
        if (gamesessionResults.length === 0) {
            return res.status(404).json({ message: 'Game session not found' });
        }
        
        const gamesession = gamesessionResults[0];
     
        // Start a transaction
        await connection.beginTransaction();

        var creator_wallet;
        var creator_withdrawal;
        var opponent_wallet;
        var opponent_withdrawal;

        // Determine whether the user is the creator or opponent
        if (userId == gamesession.creator_id) {
             if(gamesession.creator_status != null){
              res.status(403).json({ message: 'You Already Updated results' });
             }
            await connection.execute(
              `UPDATE GameSessions SET creator_status = ?,creator_screenshot_path = ? ,creator_cancel_reason = ?  WHERE challenge_id = ?`,
               [matchStatus[0],newScreenshotPath,cancelReason[0] ,challengeId[0]]       
            );

        } else if (userId == gamesession.opponent_id) {
            if(gamesession.opponent_status != null){
            res.status(403).json({ message: 'You Already Updated results' });
            }
            await connection.execute(
              `UPDATE GameSessions SET opponent_status = ?, opponent_screenshot_path = ? , opponent_cancel_reason = ?  WHERE challenge_id = ?`,
            [matchStatus[0],newScreenshotPath,cancelReason[0],challengeId[0]]
          );

        } else {
            return res.status(403).json({ message: 'Unauthorized' });
        }
    
        // Fetch the updated session data
        const [updatedSessionResults] = await connection.execute(
            `SELECT * FROM GameSessions WHERE challenge_id = ?`,
            [challengeId[0]]
        );
    
        const updatedSession = updatedSessionResults[0];

        const [temp1] = await connection.execute(`SELECT * from Users WHERE user_id = ?`,[updatedSession.creator_id]);
        creator_wallet = temp1[0].wallet_balance;
        creator_withdrawal = temp1[0].withdrawal_balance;
    
        const [temp2] = await connection.execute(`SELECT * from Users WHERE user_id = ? `,[updatedSession.opponent_id]);
        opponent_wallet = temp2[0].wallet_balance;
        opponent_withdrawal = temp2[0].withdrawal_balance;

        // Handle the logic based on the new match status
        if (updatedSession.creator_status === 'win' && updatedSession.opponent_status === 'win') {
            await connection.execute(
                `UPDATE GameSessions SET match_disputed = TRUE ,  session_status = 'dispute' WHERE challenge_id = ?`,[challengeId[0]]
            );
            // Emit the event to all connected clients
            res.socket.server.io.emit('disputeGameCreated');
           
        } else if (updatedSession.creator_status && updatedSession.opponent_status) {
            if (updatedSession.creator_status === 'win' && updatedSession.opponent_status === 'lose') {
            
              await connection.execute(
                    `UPDATE GameSessions SET winner_id = ? , session_status = 'completed' WHERE challenge_id = ?`,
                    [updatedSession.creator_id,challengeId[0]]
                );
                 
                await connection.execute(
                  `UPDATE Users SET withdrawal_balance = withdrawal_balance + ? WHERE user_id = ?`,
                [updatedSession.prize,updatedSession.creator_id] 
                );
                  
                if(creator_wallet < 0) {
                  await connection.execute(
                    `UPDATE Users SET wallet_balance = 0   WHERE user_id = ?`,[updatedSession.creator_id] 
                  );
                  creator_wallet = 0;
                }  

                if(opponent_wallet<0) {
                  await connection.execute(
                    `UPDATE Users SET wallet_balance = 0   WHERE user_id = ?`,[updatedSession.opponent_id] 
                  );
                  opponent_wallet =0;
                }

                

                // sync with usersession table
                await connection.execute(
                  `UPDATE UserSessions SET mychallenge = NULL, myopponent = NULL, running_challenge_id = NULL , active_challenge_id = NULL , is_accepted =NULL  WHERE user_id = ?`,
                  [updatedSession.creator_id] 
                );

                await connection.execute(
                  `UPDATE UserSessions SET mychallenge = NULL, myopponent = NULL, running_challenge_id = NULL , active_challenge_id =NULL , is_accepted = NULL  WHERE user_id = ?`,
                  [updatedSession.opponent_id] 
                );
                
                creator_withdrawal = creator_withdrawal + updatedSession.prize;

                // Emit event to notify the user for balance update
                res.socket.server.io.emit('balanceUpdate', { userId : gamesession.creator_id ,  totalbal : creator_wallet + creator_withdrawal });
                // res.socket.server.io.emit('balanceUpdate', { userId : gamesession.opponent_id , totalbal : opponent_wallet + opponent_withdrawal });
                
                // First emit
                res.socket.server.io.emit('closeRunningChallengeState', { userId: gamesession.creator_id ,ischallengeCreator : true });
                
                // Set a delay (e.g., 500 milliseconds) before executing the second emit
                setTimeout(() => {
                  // Second emit
                   res.socket.server.io.emit('closeRunningChallengeState', { userId: gamesession.opponent_id , ischallengeCreator : false });
                }, 500); // 500 milliseconds delay

            } else if (updatedSession.creator_status === 'lose' && updatedSession.opponent_status === 'win') {
  
              
               await connection.execute(
                `UPDATE GameSessions SET winner_id = ? , session_status = 'completed' WHERE challenge_id = ?`,
                [updatedSession.opponent_id,challengeId[0]]
                );
               await connection.execute(
                `UPDATE Users SET withdrawal_balance = withdrawal_balance + ? WHERE user_id = ?`,
                [updatedSession.prize,updatedSession.opponent_id] 
               );

               if(creator_wallet < 0) {
                await connection.execute(
                  `UPDATE Users SET wallet_balance = 0   WHERE user_id = ?`,[updatedSession.creator_id] 
                );
                creator_wallet=0;
              }  

              if(opponent_wallet<0) {
                await connection.execute(
                  `UPDATE Users SET wallet_balance = 0   WHERE user_id = ?`,[updatedSession.opponent_id] 
                );
                creator_wallet=0;
              }

              // sync with usersessions table
              await connection.execute(
                `UPDATE UserSessions SET mychallenge = NULL, myopponent = NULL, running_challenge_id = NULL , active_challenge_id = NULL , is_accepted =NULL  WHERE user_id = ?`,
                [updatedSession.creator_id] 
              );

              await connection.execute(
                `UPDATE UserSessions SET mychallenge = NULL, myopponent = NULL, running_challenge_id = NULL , active_challenge_id =NULL , is_accepted = NULL  WHERE user_id = ?`,
                [updatedSession.opponent_id] 
              );

               opponent_withdrawal = opponent_withdrawal + updatedSession.prize;

               // Emit event to notify the user for balance update
              //  res.socket.server.io.emit('balanceUpdate', { userId : gamesession.creator_id ,  totalbal : creator_wallet + creator_withdrawal });
               res.socket.server.io.emit('balanceUpdate', { userId : gamesession.opponent_id , totalbal : opponent_wallet + opponent_withdrawal });
               
               // First emit
               res.socket.server.io.emit('closeRunningChallengeState', { userId: gamesession.creator_id ,ischallengeCreator : true });
                
               // Set a delay (e.g., 500 milliseconds) before executing the second emit
               setTimeout(() => {
                 // Second emit
                  res.socket.server.io.emit('closeRunningChallengeState', { userId: gamesession.opponent_id , ischallengeCreator : false });
               }, 500); // 500 milliseconds delay

            } else if (updatedSession.creator_status === 'win' && updatedSession.opponent_status === 'cancel') {
              await connection.execute(
               `UPDATE GameSessions SET  match_disputed = TRUE , session_status = 'dispute' WHERE challenge_id = ?`,
               [challengeId[0]]
               );

               // Emit the event to all connected clients
               res.socket.server.io.emit('disputeGameCreated');

            } else if (updatedSession.creator_status === 'cancel' && updatedSession.opponent_status === 'win') {
              await connection.execute(
               `UPDATE GameSessions SET match_disputed = TRUE , session_status = 'dispute' WHERE challenge_id = ?`,
               [challengeId[0]]
               );    

               // Emit the event to all connected clients
               res.socket.server.io.emit('disputeGameCreated');
            }  
             else if (updatedSession.creator_status === 'lose' && updatedSession.opponent_status === 'lose') {
                await connection.execute(
                    `UPDATE GameSessions SET session_status = 'completed'  WHERE challenge_id = ?`,
                    [challengeId[0]]
                );
                // sync with usersessions table
              await connection.execute(
                `UPDATE UserSessions SET mychallenge = NULL, myopponent = NULL, running_challenge_id = NULL , active_challenge_id = NULL , is_accepted =NULL  WHERE user_id = ?`,
                [updatedSession.creator_id] 
              );

              await connection.execute(
                `UPDATE UserSessions SET mychallenge = NULL, myopponent = NULL, running_challenge_id = NULL , active_challenge_id =NULL , is_accepted = NULL  WHERE user_id = ?`,
                [updatedSession.opponent_id] 
              );

              // First emit
             res.socket.server.io.emit('closeRunningChallengeState', { userId: gamesession.creator_id ,ischallengeCreator : true });
             
             // Set a delay (e.g., 500 milliseconds) before executing the second emit
             setTimeout(() => {
               // Second emit
                res.socket.server.io.emit('closeRunningChallengeState', { userId: gamesession.opponent_id , ischallengeCreator : false });
               }, 500); // 500 milliseconds delay

            } else if( (updatedSession.creator_status === 'cancel' && updatedSession.opponent_status === 'cancel') ||
                       (updatedSession.creator_status === 'lose' && updatedSession.opponent_status === 'cancel')   ||
                       (updatedSession.creator_status === 'cancel' && updatedSession.opponent_status === 'lose') ){

              await connection.execute(
                `UPDATE GameSessions SET   session_status = 'cancelled' , opponent_cancel_reason = ? WHERE challenge_id = ?`,
                [cancelReason[0],challengeId[0]]
              );
               
              if(creator_wallet >= 0) {
                const refund = gamesession.fee;
                await connection.execute(
                  `UPDATE Users SET  wallet_balance = ? + ?  WHERE user_id = ?`,
                  [creator_wallet,refund,gamesession.creator_id]
                );
                creator_wallet = creator_wallet + refund;  // for emmiting on socket for real time update of balance
              }

              if(creator_wallet < 0) {
                const refund = gamesession.fee;
                await connection.execute(
                  `UPDATE Users SET  wallet_balance = ? + ? , withdrawal_balance = withdrawal_balance - ?   WHERE user_id = ?`,
                  [creator_wallet,refund,creator_wallet,gamesession.creator_id]
                );
                creator_withdrawal = creator_withdrawal - creator_wallet;
                creator_wallet = creator_wallet + refund;
              }

              if(opponent_wallet  >= 0) {
                const refund = gamesession.fee;
                await connection.execute(
                  `UPDATE Users SET  wallet_balance = ? + ?  WHERE user_id = ?`,
                  [opponent_wallet,refund,gamesession.opponent_id]

                );
                opponent_wallet = opponent_wallet + refund;
              }  

              if(opponent_wallet  < 0) {
                const refund = gamesession.fee;
                await connection.execute(
                  `UPDATE Users SET  wallet_balance = ? + ? , withdrawal_balance = withdrawal_balance - ?   WHERE user_id = ?`,
                  [opponent_wallet,refund,opponent_wallet,gamesession.opponent_id]
                );
                opponent_withdrawal = opponent_withdrawal - opponent_wallet;
                opponent_wallet = opponent_wallet + refund;
              }  
               
              
               // Emit event to notify the user for balance update
               res.socket.server.io.emit('balanceUpdate', { userId : gamesession.creator_id ,  totalbal : creator_wallet + creator_withdrawal });
               res.socket.server.io.emit('balanceUpdate', { userId : gamesession.opponent_id , totalbal : opponent_wallet + opponent_withdrawal });
  
              

              // sync with usersessions table
              await connection.execute(
                `UPDATE UserSessions SET mychallenge = NULL, myopponent = NULL, running_challenge_id = NULL , active_challenge_id = NULL , is_accepted =NULL  WHERE user_id =?`,
                [updatedSession.creator_id] 
              );

              await connection.execute(
                `UPDATE UserSessions SET mychallenge = NULL, myopponent = NULL, running_challenge_id = NULL , active_challenge_id =NULL , is_accepted = NULL  WHERE user_id = ?`,
                [updatedSession.opponent_id] 
              );
              
             // First emit
             res.socket.server.io.emit('closeRunningChallengeState', { userId: gamesession.creator_id ,ischallengeCreator : true });
             
             // Set a delay (e.g., 500 milliseconds) before executing the second emit
             setTimeout(() => {
               // Second emit
                res.socket.server.io.emit('closeRunningChallengeState', { userId: gamesession.opponent_id , ischallengeCreator : false });
               }, 500); // 500 milliseconds delay
            }  
        }
      
        // Commit the transaction
        await connection.commit();
    
        res.json({ message: 'Result updated successfully' });
 
    } catch (error) {
      await connection.rollback();
      console.error('Error processing form:', error);
      res.status(500).json({ message: 'Internal server error' });
    } finally {
      ongoingRequests.delete(userId); // Remove the user from tracking after request is processed
      connection.end(); // Close the connection after executing the query
    }
  });
});


