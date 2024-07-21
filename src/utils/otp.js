// utils/otp.js
import axios from 'axios';
import { updateUserSecretKey } from './securityutils';

const customer_id = process.env.C_ID;
const auth_token =  process.env.AUTH_TOKEN;

 
// Function to send OTP via SMS using Twilio
export async function sendOTP(phoneNumber) {
   
    axios.post(`https://cpaas.messagecentral.com/verification/v2/verification/send?countryCode=91&customerId=${customer_id}&flowType=SMS&mobileNumber=${phoneNumber}&otpLength=6`,
        { },{
        headers: {
          'authToken': `${auth_token}`
        }
      })
      .then(async (response) => {
        console.log('otp sent successfully with verificationID',response.data.data.verificationId);
        await updateUserSecretKey(phoneNumber, response.data.data.verificationId);
      })
      .catch(error => {
        console.error('Error setting  myopponent state:', error);
      });
      
}

export async function sendTextSMS(phoneNumber) {
   
  axios.post(`https://cpaas.messagecentral.com/verification/v2/verification/send?countryCode=91&customerId=${customer_id}&senderId=UTOMOB&type=SMS&flowType=SMS&mobileNumber=${phoneNumber}&message=Welcome to Message Central. We are delighted to have you here! - Powered by U2opia`,
      { },{
      headers: {
        'authToken': `${auth_token}`
      }
    })
    .then(async (response) => {
      console.log('TEXT SMS sent successfully with verificationID',response.data.data.verificationId);
    })
    .catch(error => {
      console.error('Error setting  myopponent state:', error);
    });
    
}
 