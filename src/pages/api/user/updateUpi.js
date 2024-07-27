// pages/api/user/updateUpi.js

import { connectToDatabase } from "src/database/db";
import authMiddleware from "src/utils/authMiddleware";
import { getUserByUserId } from "src/utils/securityutils";
 

export default authMiddleware( async function handler(req, res) {
  if (req.method === 'POST') {
    const { userId } = req.query;
    const {upiID,FullName} = req.body

    if (!userId || !upiID || !FullName ) {
      return res.status(400).json({ message: 'Missing required Feilds' });
    }

    // const user = await getUserByUserId(userId);
   
    // const name1 =  FullName.replace(/\s+/g, '').toLowerCase();
    // const name2 = user.name.replace(/\s+/g, '').toLowerCase();
   
    // if(!name1.includes(name2)){
    //     return res.status(400).json({message: 'UPI Id Bank Name Does not match With your KYC Name'})
    // }
  
    const connection = await connectToDatabase();
    
    try {
      
     const result =   await connection.execute(`UPDATE Users SET upi_id = ?   WHERE user_id = ? `,
      [upiID,userId]
     );

      res.status(200).json("UPI ID updated" );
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
