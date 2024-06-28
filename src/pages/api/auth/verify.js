// pages/api/verify.js

import { sign } from 'jsonwebtoken';
import speakeasy from 'speakeasy';
import { getUserByPhoneNumber, updateUserStatusByPhoneNumber , getSecret } from 'src/utils/securityutils';
 
export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ message: 'Method Not Allowed' });
  }

  const { phone_number, otp } = req.body;

  try {
    const user = await getUserByPhoneNumber(phone_number);

    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    // Verify OTP
    const isValidOTP = speakeasy.totp.verify({
      secret: user.secret_key,
      encoding: 'base32',
      step: 30, // OTP changes every 30 seconds
      token: otp,
      window: 1,
    });

    if (!isValidOTP) {
      return res.status(401).json({ message: 'Invalid OTP' });
    }

    // Update user status to active
    await updateUserStatusByPhoneNumber(phone_number, 'active');
    
  
    // Generate JWT token
    const token = sign({ userId: user.id, role: user.role }, await getSecret(user.phone_number) , {
      expiresIn: '24h', // Token expires after 24 hours
    });

    res.status(200).json({ token,user });
  } catch (error) {
    console.error('Verification error:', error);
    res.status(500).json({ message: 'Internal Server Error' });
  }
}
