// pages/api/user/offline.js
import { connectToDatabase } from "src/database/db";
import authMiddleware from "src/utils/authMiddleware";


export default  authMiddleware ( async function handler(req, res) {
    if (req.method === 'POST') {
        const { userId } = req.query;
        

    if (!userId ) {
        return res.status(400).json({ message: 'Missing required Feilds' });
    }
      
    const connection = await connectToDatabase();
    try {
     
          const result =   await connection.execute(`UPDATE Users SET isOnline = FALSE   WHERE user_id = ? `,
              [userId]
             );
           
             // Emit event for to make this user offline user

          
             res.socket.server.io.emit('user-inactive', { userId });   

     
           res.status(200).json("OK" );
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
