// pages/api/verify.js

import { sign } from 'jsonwebtoken';

import { getUserByPhoneNumber, updateUserStatusByPhoneNumber , getSecret } from 'src/utils/securityutils';
import axios from 'axios';


 
export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ message: 'Method Not Allowed' });
  }

  const { phone_number, otp } = req.body;
  const customer_id = process.env.C_ID;
  const auth_token =  process.env.AUTH_TOKEN;

  try {
    const user = await getUserByPhoneNumber(phone_number);

    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }
     
    const verificationId = user.secret_key;

    console.log(" print secretKey of user",verificationId);

    // validate otp api call
    axios.get(`https://cpaas.messagecentral.com/verification/v2/verification/validateOtp?countryCode=91&mobileNumber=${phone_number}&verificationId=${verificationId}&customerId=${customer_id}&code=${otp}`,
      {
        headers: {
          'authToken': `${auth_token}`
        }
      }
    )
      .then(response => {
        const isValidOTP = response.data.message;
         
        if (isValidOTP !== 'SUCCESS') {
          return res.status(401).json({ message: 'Invalid OTP' });
        }
        
      })
      .catch(error => {
        console.error('Error fetching active challenge:', error);
      });


    // Update user status to active
    await updateUserStatusByPhoneNumber(phone_number, 'active');
    
    // Generate JWT token
    const token = sign({ userId: user.user_id, role: user.role , phoneNumber : phone_number  }, process.env.JWT_SECRET , {
      expiresIn: '24h', // Token expires after 24 hours
    });

    res.status(200).json({ token,user });
  } catch (error) {
    console.error('Verification error:', error);
    res.status(500).json({ message: 'Internal Server Error' });
  }
}
