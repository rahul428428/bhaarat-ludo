// pages/api/challenge/request.js

import { connectToDatabase } from "src/database/db";
import authMiddleware from "src/utils/authMiddleware";
import { getUserByUserId } from "src/utils/securityutils";
import { getCreatorIdByChallengeId } from "src/utils/securityutils";
import { sendNotification } from "src/utils/sendnotification";


export default authMiddleware( async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ message: 'Method Not Allowed' });
  }
  
  const connection = await connectToDatabase();

  const { challengeId, userId } = req.body;
  
  const user = await getUserByUserId(userId);
  const requesting_username = user.username;
  const user_avatar = user.avatar;

  const [challenge] = await connection.execute('SELECT * FROM Challenges WHERE challenge_id = ?',[challengeId]);
  const [activeChallenge] = await connection.execute(`SELECT * FROM Challenges WHERE creator_id = ${userId} AND status = 'active' `);
 
  // check if the creator has any running challenge
  const [UserSessions] = await connection.execute(`SELECT is_accepted FROM UserSessions where user_id = ${userId} `);
        
  if(UserSessions[0].is_accepted !== null){
     return res.status(400).json({ message: 'You have an active match'});
  }
  
  if(activeChallenge.length>0){
    return res.status(400).json({ message: 'Please cancel your challenge before' });
 }

  if(user.wallet_balance + user.withdrawal_balance < challenge[0].entry_fee){
    return res.status(409).json({message : 'Not Sufficient Balance'});
  }

  
  console.log('requesting user name', requesting_username );
  if (!challengeId || !userId) {
    return res.status(400).json({ message: 'Missing challengeId or userId in request body' });
  }
 
  const creator_id = await getCreatorIdByChallengeId(challengeId);

  if(creator_id == userId){
    return res.status(409).json({message : 'User cannot send request to challenge created by same user'});
  }

  try {
    // Check if the challenge exists and is open for requests
    const challenge = await connection.execute('SELECT * FROM Challenges WHERE challenge_id = ?', [challengeId]);
    if (!challenge || challenge.length === 0) {
      return res.status(404).json({ message: 'Challenge not found' });
    }

    const [myExistingRequest] = await connection.execute(`SELECT *  FROM ChallengeRequest  WHERE requesting_user_id = ${userId} AND status = 'pending' ORDER BY created_at DESC  LIMIT 1;`);
    
    if (myExistingRequest.length > 0) {
      console.log("debugging in challenge request",myExistingRequest[0].challenge_id);
      const ParentChallengeofRequset = await connection.execute(`SELECT * FROM Challenges WHERE challenge_id = ${myExistingRequest[0].challenge_id} AND status = 'active' `); 
  
        if ( ParentChallengeofRequset[0].length > 0) {
          return res.status(409).json({ message: 'You already sent a request for a challenge' });
        }
    }

    // Check if the user already has a pending request for this challenge
    const existingRequest = await connection.execute('SELECT * FROM ChallengeRequest WHERE challenge_id = ?', [challengeId]);
    console.log(existingRequest[0]);
    if ( existingRequest[0].length > 0) {
      return res.status(409).json({ message: 'Challenge Creator already has a pending request for this challenge' });
    }

    // Insert the new challenge request into the database
    const result = await connection.execute('INSERT INTO ChallengeRequest (challenge_id, requesting_user_id) VALUES (?, ?)', [challengeId, userId]);
    const [Challenges] = await connection.execute('SELECT * FROM Challenges WHERE challenge_id = ?', [challengeId]);
 

    const creator_id = Challenges[0].creator_id;

    if (result.affectedRows === 0) {
      return res.status(500).json({ message: 'Failed to create challenge request' });
    }

    const opponent = { challengeId, userId, requesting_username, user_avatar };
    
    //Stringify the Json and save myOpponent for Cretor in UserSessions
    await connection.execute(
      `UPDATE UserSessions SET myopponent = ? WHERE user_id = ?`,
      [JSON.stringify(opponent), creator_id]
    );

    await connection.execute(`UPDATE UserSessions SET active_challenge_id = ${challengeId}, is_accepted = NULL WHERE user_id = ${userId}` );

    if (res.socket.server.io) {
      console.log(`Emitting Challenge Request event for challengeId: ${challengeId}`);
      res.socket.server.io.emit('challengeRequestCreated', { challengeId, userId, requesting_username , user_avatar });
    }
   
    const creatorUser = await getUserByUserId(creator_id);

    // notify the other using push notification with help of firebase
    const fcmToken = creatorUser.fcm_token;
    const message = `Join Fast`;
    const messageIcon = user_avatar;
    const messageTitle = `${requesting_username} has sent you request to play challenge`;
    const url =  "https://bhaaratludo.com" ;
    
  
    try {
      const response = await sendNotification(fcmToken, message , messageTitle ,messageIcon,url);
      console.log('Notification sent:', response);
    } catch (error) {
      console.error('Failed to send notification:', error);
    }

    // Respond with success message
    return res.status(200).json( {challengeId,userId,requesting_username});
  } catch (error) {
    console.error('Error creating challenge request:', error);
    return res.status(500).json({ message: 'Internal server error' });
  } finally {
    connection.end(); // Close the connection after executing the query
  }
});