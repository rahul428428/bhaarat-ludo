// pages/api/user/isAdhaarExist.js

import { connectToDatabase } from "src/database/db";
import authMiddleware from "src/utils/authMiddleware";
 

export default authMiddleware( async function handler(req, res) {
  if (req.method === 'POST') {
    const { userId } = req.query;
    const { adhaar_no } = req.body

    if (!userId || !adhaar_no ) {
      return res.status(400).json({ message: 'Missing required Feilds' });
    }

    const connection = await connectToDatabase();
    
    try {
      
     const result =   await connection.execute(`SELECT aadhar FROM Users  WHERE    aadhar = ? `,
      [adhaar_no]
     );
      if(result[0].length === 1){
        res.status(200).json({data: true});
      }
      res.status(200).json({data: false});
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
