// pages/api/challenge/deleterequest.js

import { connectToDatabase } from "src/database/db";
import authMiddleware from "src/utils/authMiddleware";
import { getUserByPhoneNumber, getUsernameByPhoneNumber } from "src/utils/securityutils";
import { getCreatorIdByChallengeId } from "src/utils/securityutils";

export default authMiddleware( async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ message: 'Method Not Allowed' });
  }
  
  const connection = await connectToDatabase();

  const { challengeId, userId , phone_number } = req.body;
  const requesting_username = await getUsernameByPhoneNumber(phone_number);
  const requesting_user = await getUserByPhoneNumber(phone_number);
  console.log('Opponent is',requesting_user.user_id );
  const requesting_userId  = requesting_user.user_id;
 
  if (!challengeId || !userId) {
    return res.status(400).json({ message: 'Missing challengeId or userId in request body' });
  }
   

  try {

    // Start transaction
    await connection.beginTransaction();
    // check if the creator already created the match then dont allow to delete request
    const [GameSessions] = await connection.execute(`SELECT * FROM GameSessions where challenge_id = ${challengeId}  AND session_status = 'pending' `);

   if(GameSessions.length>0){
      return res.status(400).json({ message: 'Opponent Has Already started the match'});
   }

    // Check if the challenge request exists
    const existingRequest = await connection.execute('SELECT * FROM ChallengeRequest WHERE challenge_id = ? AND requesting_user_id = ?', [challengeId, userId]);
    if (existingRequest[0].length === 0) {

     const result = await connection.execute(`UPDATE UserSessions SET myopponent = NULL WHERE user_id = ${requesting_userId}`);
      
      return res.status(404).json({ message: 'Challenge request not found' });
    }
    const creatorId = await getCreatorIdByChallengeId(challengeId);
    
    //set is Accept false in usersessions table for creator of challenge
    const[sessionResult] = await connection.execute(
      'UPDATE UserSessions SET is_accepted = NULL WHERE user_id = ?',
      [creatorId]
  );

    // Delete the challenge request                                          
    const result = await connection.execute('DELETE FROM ChallengeRequest WHERE challenge_id = ? AND requesting_user_id = ?', [challengeId, userId]);
    
    

    if (result.affectedRows === 0) {
      return res.status(500).json({ message: 'Failed to delete challenge request' });
    }
    
    if (res.socket.server.io) {
      console.log(`Emitting delete Challenge Request event for challengeId: ${challengeId}`);
      res.socket.server.io.emit('challengeRequestDeleted', { challengeId, userId, requesting_username });
    }

    
    
    // Clear State in UserSessions table for Creator or opponent
    await connection.execute( `UPDATE UserSessions SET active_challenge_id = NULL ,is_accepted = NULL , myopponent = NULL WHERE user_id = ${userId} OR user_id =${creatorId} `);
   
    // Commit transaction
    await connection.commit();     
    
    // Respond with success message
    return res.status(200).json({challengeId,userId,requesting_username});
  } catch (error) {
    await connection.rollback();
    console.error('Error deleting challenge request:', error);
    return res.status(500).json({ message: 'Internal server error' });
  } finally {
    connection.end(); // Close the connection after executing the query
  }  
});