// pages/api/user/updateKYC.js

import { connectToDatabase } from "src/database/db";
import authMiddleware from "src/utils/authMiddleware";
 

export default authMiddleware( async function handler(req, res) {
  if (req.method === 'POST') {
    const { userId } = req.query;
    const {FullName , adhaar_no , imageBase64 ,Address } = req.body

    if (!userId || !FullName || !adhaar_no || !Address || !imageBase64) {
      return res.status(400).json({ message: 'Missing required Feilds' });
    }

    const connection = await connectToDatabase();
    
    try {
      
     const result =   await connection.execute(`UPDATE Users SET aadhar = ? , name = ? , address = ? , image_base64 = ? , is_Verified = TRUE  WHERE user_id = ? `,
      [adhaar_no,FullName,Address,imageBase64,userId]
     );

      res.status(200).json("user kyc updated" ,result);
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
