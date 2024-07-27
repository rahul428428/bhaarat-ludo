// pages/api/user/update-avatar.js

import { connectToDatabase } from "src/database/db";
import authMiddleware from "src/utils/authMiddleware";
import { getUserByUserId } from "src/utils/securityutils";
 

export default authMiddleware( async function handler(req, res) {
  if (req.method === 'POST') {
    const { userId } = req.query;
    const {avatarPath} = req.body

    if (!userId || !avatarPath ) {
      return res.status(400).json({ message: 'Missing required Feilds' });
    }

    const user = await getUserByUserId(userId);
   
    const connection = await connectToDatabase();
    
    try {
      
     const result =   await connection.execute(`UPDATE Users SET avatar = ?   WHERE user_id = ? `,
      [avatarPath,userId]
     );

      res.status(200).json("Avatar updated" );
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
