// pages/api/gamesession/create.js

import { connectToDatabase } from "src/database/db";
import authMiddleware from "src/utils/authMiddleware";
import { getUserByUserId } from "src/utils/securityutils";
import { sendNotification } from "src/utils/sendnotification";


export default authMiddleware(async function handler(req, res) {
  if (req.method === 'POST') {
    const { challenge_id, creator_id, opponent_id, creator_username, opponent_username, fee, prize } = req.body;

    const connection = await connectToDatabase();

    const creator = await getUserByUserId(creator_id);
    const opponent = await getUserByUserId(opponent_id);
    const creator_avatar = creator.avatar;
    const opponent_avatar = opponent.avatar;
    const creatorUpdatedWallet = creator.wallet_balance - fee;
    const opponentUpdatedWallet = opponent.wallet_balance - fee;
    var  creatorWithdrawBal = creator.withdrawal_balance;
    var  opponentWithdrawBal = opponent.withdrawal_balance;

    console.log("debug create game session",opponent_id);

    if(creator.wallet_balance < fee) {
      creatorWithdrawBal = creatorWithdrawBal + creatorUpdatedWallet;
    }

    if(opponent.wallet_balance < fee) {
      opponentWithdrawBal = opponentWithdrawBal + opponentUpdatedWallet;
    }
    
  
    try {
      // Start transaction
      await connection.beginTransaction();
    
      // Validate request body
      if (!challenge_id || !creator_id || !opponent_id || !creator_username || !opponent_username || fee == null || prize == null) {
        return res.status(400).json({ message: 'Missing required fields' });
      }
    
      // Check if the requesting user deleted the challenge request then don't allow further this API to create game session
      const [chRequest] = await connection.execute(
        `SELECT * FROM ChallengeRequest WHERE challenge_id = ? AND status = 'pending'`,
        [challenge_id]
      );
    
      if (chRequest.length === 0) {
        return res.status(400).json({ message: 'Challenge request deleted' });
      }
    
      const [sessions] = await connection.execute(
        `SELECT creator_id FROM GameSessions WHERE challenge_id = ?`,
        [challenge_id]
      );
    
      if (sessions.length !== 0) {
        return res.status(400).json({ message: 'Game session already created for this challenge' });
      }
    
      // Insert the new game session
      const [result] = await connection.execute(
        `INSERT INTO GameSessions 
        (challenge_id, creator_id, opponent_id, creator_username, opponent_username, creator_avatar, opponent_avatar, fee, prize) 
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
        [challenge_id, creator_id, opponent_id, creator_username, opponent_username, creator_avatar, opponent_avatar, fee, prize]
      );
    
      // Deduct fee for match and update wallet
      await connection.execute(
        `UPDATE Users SET wallet_balance = ?, withdrawal_balance = ? WHERE user_id = ?`,
        [creatorUpdatedWallet, creatorWithdrawBal, creator_id]
      );
    
      await connection.execute(
        `UPDATE Users SET wallet_balance = ?, withdrawal_balance = ? WHERE user_id = ?`,
        [opponentUpdatedWallet, opponentWithdrawBal, opponent_id]
      );
    
      // Update the challenge status to 'accepted'
      const [resultNew] = await connection.execute(
        `UPDATE ChallengeRequest SET status = 'accepted' WHERE challenge_id = ?`,
        [challenge_id]
      );
    
      const [sessionResult] = await connection.execute(
        `UPDATE UserSessions SET is_accepted = TRUE WHERE user_id = ?`,
        [creator_id]
      );
    
      if (resultNew.affectedRows === 0 || sessionResult.affectedRows === 0) {
        return res.status(404).json({ message: 'Challenge not found' });
      }
    
      // Update isAccepted to true for opponent user
      await connection.execute(
        `UPDATE UserSessions SET active_challenge_id = ?, is_accepted = TRUE WHERE user_id = ?`,
        [challenge_id, opponent_id]
      );
    
      // Commit transaction
      await connection.commit();
    
      // Emit event to notify the user
      res.socket.server.io.emit('challengeAccepted', { challengeId: challenge_id, opponentId: opponent_id });
    
      // Emit event to notify the user for balance update
      res.socket.server.io.emit('balanceUpdate', { userId: creator_id, totalbal: creatorUpdatedWallet + creatorWithdrawBal });
      res.socket.server.io.emit('balanceUpdate', { userId: opponent_id, totalbal: opponentUpdatedWallet + opponentWithdrawBal });
    
      const newRunningChallenge = {
        challenge_id,
        creator_username,
        opponent_username,
        creator_avatar,
        opponent_avatar,
        fee,
        prize,
      };
    
      res.socket.server.io.emit('newRunningGameSesions', newRunningChallenge);

       // notify the other using push notification with help of firebase
       const fcmToken = opponent.fcm_token;
       const message = `Join Fast`;
       const messageIcon = opponent_avatar;
       const messageTitle = `${creator_username} has accepted your challenge`;
       const url =  "https://bhaaratludo.com" ;
       
     
       try {
         const response = await sendNotification(fcmToken, message , messageTitle ,messageIcon,url);
         console.log('Notification sent:', response);
       } catch (error) {
         console.error('Failed to send notification:', error);
       }
 

      res.status(201).json({ message: 'Game session created successfully', session_id: result.insertId });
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
