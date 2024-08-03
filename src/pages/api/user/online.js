// pages/api/user/online.js
import { connectToDatabase } from "src/database/db";
import { getUserByUserId } from "src/utils/securityutils";
import authMiddleware from "src/utils/authMiddleware";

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
