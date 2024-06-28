// // utils/otp.js

// import twilio from 'twilio';

// const accountSid = 'YOUR_TWILIO_ACCOUNT_SID';
// const authToken = 'YOUR_TWILIO_AUTH_TOKEN';
// const twilioPhoneNumber = 'YOUR_TWILIO_PHONE_NUMBER';

// const client = twilio(accountSid, authToken);

// // Function to send OTP via SMS using Twilio
// export async function sendOTP(phoneNumber, otp) {
//   try {
//     await client.messages.create({
//       body: `Your OTP for login is: ${otp}`,
//       from: twilioPhoneNumber,
//       to: phoneNumber,
//     });
//     console.log('OTP sent successfully to:', phoneNumber);
//   } catch (error) {
//     console.error('Error sending OTP:', error);
//     throw new Error('Failed to send OTP');
//   }
// }
