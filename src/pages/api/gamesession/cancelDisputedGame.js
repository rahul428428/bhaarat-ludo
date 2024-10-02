// pages/api/gamesession/updateDisputedGame.js

import { connectToDatabase } from "src/database/db";
import authAdminMiddleware from "src/utils/authAdminMiddleware";
import { getUserByUserId } from "src/utils/securityutils";

// In-memory object to track ongoing requests
const ongoingRequests = new Map();

export default authAdminMiddleware(async function handler(req, res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', ['POST']);
    return res.status(405).end(`Method ${req.method} Not Allowed`);
  }
  
  const { userId } = req.query;

  // Check if there's an ongoing request for this user
  if (ongoingRequests.has(userId)) {
    return res.status(429).json({ message: 'Request is already being processed' });
   }

   // Mark the request as ongoing for this user
   ongoingRequests.set(userId, true); 
  
  const { sessionId } = req.body;

  if ( !sessionId) {
    return res.status(400).json({ message: 'Session ID are required.' });
  }

  const connection = await connectToDatabase();

  try {
    const [session] = await connection.execute(
      `SELECT creator_id, opponent_id, prize , fee ,session_status FROM GameSessions WHERE session_id = ?`,
      [sessionId]
    );

    if (session.length === 0) {
      return res.status(404).json({ message: 'Session not found.' });
    }

    const { creator_id, opponent_id, prize , fee , session_status } = session[0];
   
   
    if(session_status === 'cancelled'){
        res.status(403).json({ message: 'You Already Updated results' });
    }


    let creator_wallet;
    let creator_withdrawal;
    let opponent_wallet;
    let opponent_withdrawal;

    const temp1 = await getUserByUserId(creator_id); 
    creator_wallet = temp1.wallet_balance;
    creator_withdrawal = temp1.withdrawal_balance;

    const temp2 = await getUserByUserId(opponent_id); 
    opponent_wallet = temp2.wallet_balance;
    opponent_withdrawal = temp2.withdrawal_balance;


    // Start a transaction
    await connection.beginTransaction();
    
    if(creator_wallet >= 0) {
        const refund = fee;
        await connection.execute(
          `UPDATE Users SET  wallet_balance = ? + ?  WHERE user_id = ?`,
          [creator_wallet,refund,creator_id]
        );
        creator_wallet = creator_wallet + refund;  // for emmiting on socket for real time update of balance
      }

      if(creator_wallet < 0) {
        const refund = fee;
        await connection.execute(
          `UPDATE Users SET  wallet_balance = ? + ? , withdrawal_balance = withdrawal_balance - ?   WHERE user_id = ?`,
          [creator_wallet,refund,creator_wallet,creator_id]
        );
        creator_withdrawal = creator_withdrawal - creator_wallet;
        creator_wallet = creator_wallet + refund;
      }

      if(opponent_wallet  >= 0) {
        const refund = fee;
        await connection.execute(
          `UPDATE Users SET  wallet_balance = ? + ?  WHERE user_id = ?`,
          [opponent_wallet,refund,opponent_id]

        );
        opponent_wallet = opponent_wallet + refund;
      }  

      if(opponent_wallet  < 0) {
        const refund = fee;
        await connection.execute(
          `UPDATE Users SET  wallet_balance = ? + ? , withdrawal_balance = withdrawal_balance - ?   WHERE user_id = ?`,
          [opponent_wallet,refund,opponent_wallet,opponent_id]
        );
        opponent_withdrawal = opponent_withdrawal - opponent_wallet;
        opponent_wallet = opponent_wallet + refund;
      } 
    


    await connection.execute(
        `UPDATE GameSessions SET   session_status = 'cancelled' , creator_status = 'cancel' , opponent_status = 'cancel'  WHERE session_id = ?`,
        [sessionId]
      );

    
    // Sync with UserSessions table
    await connection.execute(
      `UPDATE UserSessions SET mychallenge = NULL, myopponent = NULL, running_challenge_id = NULL, active_challenge_id = NULL, is_accepted = NULL WHERE user_id = ?`, 
      [creator_id]
    );

    await connection.execute(
      `UPDATE UserSessions SET mychallenge = NULL, myopponent = NULL, running_challenge_id = NULL, active_challenge_id = NULL, is_accepted = NULL WHERE user_id = ?`, 
      [opponent_id]
    );

    // First emit
    res.socket.server.io.emit('closeRunningChallengeState', { userId: creator_id, ischallengeCreator: true });
                
    // Set a delay (e.g., 500 milliseconds) before executing the second emit
    setTimeout(() => {
      // Second emit
      res.socket.server.io.emit('closeRunningChallengeState', { userId: opponent_id, ischallengeCreator: false });
    }, 500); // 500 milliseconds delay

    // Commit the transaction
    await connection.commit();
    res.status(200).json({ message: 'Game session updated successfully.' });
  } catch (error) {
    await connection.rollback();
    res.status(500).json({ message: error.message });
  } finally {
    ongoingRequests.delete(userId); // Remove the user from tracking after request is processed
    connection.end();
  }
});
