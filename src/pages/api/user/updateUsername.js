// pages/api/user/updateUsername.js

import { connectToDatabase } from "src/database/db";
import authMiddleware from "src/utils/authMiddleware";
import { getUserByUserId } from "src/utils/securityutils";
 

export default authMiddleware( async function handler(req, res) {
  if (req.method === 'POST') {
    const { userId } = req.query;
    const {userName} = req.body

    if (!userId || !userName ) {
      return res.status(400).json({ message: 'Missing required Feilds' });
    }

    if(userName.length > 12){
        return res.status(400).json({message:'Username cannot exceed 12 more than characters'});
    }

    const user = await getUserByUserId(userId);
   
    const connection = await connectToDatabase();
    
    try {
      
     const result =   await connection.execute(`UPDATE Users SET username = ?   WHERE user_id = ? `,
      [userName,userId]
     );

      res.status(200).json("User name  updated" );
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
