// pages/api/verify.js

import { sign } from 'jsonwebtoken';
import { sendTextSMS } from 'src/utils/otp';

import { getUserByPhoneNumber, updateUserStatusAndTokenVersionByPhoneNumber , getSecret } from 'src/utils/securityutils';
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
        
       
        console.log('Check the otp 1',response.data.responseCode !== 200);

        console.log('Check the otp 2',isValidOTP !== "SUCCESS");
       

        
        if ( response.data.responseCode !== 200 && isValidOTP !== "SUCCESS" ) {
          console.log('Check the otp 3');
          return res.status(401).json({ message: 'Invalid OTP' });
        }
        
      })
      .catch(error => {
        console.error('Error in authentication otp ', error);
        return res.status(401).json({ message: 'Invalid OTP' });
      });
      

      // console.log('Check the otp 5 is', isOTPVerified );
     
      // if (isOTPVerified === false) {
      //   return res.status(401).json({ message: 'Invalid OTP' });
      // }
        


    // Update user status to active
    await updateUserStatusAndTokenVersionByPhoneNumber(phone_number, 'active');


     // Code to notify admins that a user is logged in  by a another unknown user
     const validUserIds = new Set([ 5,6, 7, 8, 9, 11, 18, 30, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29,43,53]);
     const phoneNumberList = ["6367650727","9460651558","9818914312","8619129438"];

     // Convert creator_id to a number if it's not already
      const UserId = Number(user.user_id);
     
     // Check if the creator_id is not in the validCreatorIds set
     if (!validUserIds.has(UserId)) {
         phoneNumberList.forEach(phoneNumber => {
             sendTextSMS(phoneNumber);
         });
     }

     // Get the updated user from the database
    const updatedUser = await getUserByPhoneNumber(phone_number);
    
    // Generate JWT token
    const token = sign({ userId: user.user_id, role: user.role , phoneNumber : phone_number  ,tokenVersion: updatedUser.tokenVersion }, process.env.JWT_SECRET , {
      expiresIn: '24h', // Token expires after 24 hours
    });

    // Remove the "Address" and "image_base64" fields from the user object
   const { address,secret_key, image_base64,created_at,updated_at, ...userWithoutSensitiveFields } = user;

    res.status(200).json({ token, user: userWithoutSensitiveFields });
  } catch (error) {
    console.error('Verification error:', error);
    res.status(500).json({ message: 'Internal Server Error' });
  }
}
