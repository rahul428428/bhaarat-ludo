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
  
  const { winnerId, sessionId } = req.body;

  const { userId } = req.query;

  // Check if there's an ongoing request for this user
  if (ongoingRequests.has(userId)) {
    return res.status(429).json({ message: 'Request is already being processed' });
  }

   // Mark the request as ongoing for this user
   ongoingRequests.set(userId, true); 

  if (!winnerId || !sessionId) {
    return res.status(400).json({ message: 'Winner ID and Session ID are required.' });
  }

  const connection = await connectToDatabase();

  try {
    const [session] = await connection.execute(
      `SELECT creator_id, opponent_id, prize , session_status FROM GameSessions WHERE session_id = ?`,
      [sessionId]
    );

    if (session.length === 0) {
      return res.status(404).json({ message: 'Session not found.' });
    }

    const { session_status } = session[0];

    if(session_status === 'completed'){
      res.status(403).json({ message: 'Game Table already updated' });
    }

    const { creator_id, opponent_id, prize } = session[0];
   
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

    let creator_status, opponent_status;

    // Start a transaction
    await connection.beginTransaction();

    if (winnerId === creator_id) {
      creator_status = 'win';
      opponent_status = 'lose';
      console.log("debugging here", prize);   

      await connection.execute(
        `UPDATE Users SET withdrawal_balance = withdrawal_balance + ? WHERE user_id = ?`, 
        [prize, creator_id]
      );
        
      if (creator_wallet < 0) {
        await connection.execute(
          `UPDATE Users SET wallet_balance = 0 WHERE user_id = ?`, 
          [creator_id]
        );
      }  

      if (opponent_wallet < 0) {
        await connection.execute(
          `UPDATE Users SET wallet_balance = 0 WHERE user_id = ?`, 
          [opponent_id]
        );
      }

      // Penalty to opponent for updating wrong result
      // await connection.execute(
      //   `UPDATE Users SET wallet_balance = wallet_balance - 50 WHERE user_id = ?`, 
      //   [opponent_id]
      // );

    } else if (winnerId === opponent_id) {
      creator_status = 'lose';
      opponent_status = 'win';

      await connection.execute(
        `UPDATE Users SET withdrawal_balance = withdrawal_balance + ? WHERE user_id = ?`, 
        [prize, opponent_id]
      );

      if (creator_wallet < 0) {
        await connection.execute(
          `UPDATE Users SET wallet_balance = 0 WHERE user_id = ?`, 
          [creator_id]
        );
      }  

      if (opponent_wallet < 0) {
        await connection.execute(
          `UPDATE Users SET wallet_balance = 0 WHERE user_id = ?`, 
          [opponent_id]
        );
      }

      // Penalty to creator for updating wrong result
      // await connection.execute(
      //   `UPDATE Users SET wallet_balance = wallet_balance - 50 WHERE user_id = ?`, 
      //   [creator_id]
      // );
    } else {
      return res.status(400).json({ message: 'Winner ID does not match any participant.' });
    }

    await connection.execute(
      `UPDATE GameSessions SET creator_status = ?, opponent_status = ?, winner_id = ?, session_status = 'completed' WHERE session_id = ?`, 
      [creator_status, opponent_status, winnerId, sessionId]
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
