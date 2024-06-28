// pages/api/userlogin.js

import speakeasy from 'speakeasy';
import { generateSecret, getUserByPhoneNumber, createUser, updateUserSecretKey } from 'src/utils/securityutils';
// import { sendOTP } from 'src/utils/otp';

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ message: 'Method Not Allowed' });
  }
  
  

  const { phone_number } = req.body;

  try {
    let user = await getUserByPhoneNumber(phone_number);
    console.log('Im here');
    if (!user) {
      // Generate a secret key for new user
      const secretKey = generateSecret();
      const otp = speakeasy.totp({
        secret: secretKey,
        encoding: 'base32',
        step: 30, // OTP changes every 30 seconds
        window: 1, // OTP valid for 1 time step (30 seconds)
      });

      // Send OTP to the user's phone number
    // await sendOTP(phone_number, otp);
    
    console.log('Your OTP is :',otp);
    
      // Create a new user with pending status and the generated secret key
      user = await createUser(phone_number, secretKey, 'pending');

      return res.status(200).json({ message: 'OTP sent successfully', phone_number });
    }

    // Generate a new secret key for existing user
    const newSecretKey = generateSecret();
    await updateUserSecretKey(phone_number, newSecretKey);

    // Generate OTP using the new secret key
    const otp = speakeasy.totp({
      secret: newSecretKey,
      encoding: 'base32',
      step: 30, // OTP changes every 30 seconds
      window: 1, // OTP valid for 1 time step (30 seconds)
    });

    // Send OTP to the user's phone number
    // await sendOTP(phone_number, otp);

    console.log('Your OTP is :',otp);

    return res.status(200).json({ message: 'OTP sent successfully', phone_number });
  } catch (error) {
    
    console.error('Login error:', error);
    res.status(500).json({ message: 'Internal Server Error' });
  }
}
