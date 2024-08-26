import { useState , useEffect } from 'react';
import { TextField, Button, Container, Typography , Box , Snackbar  } from '@mui/material';
import { Layout as DashboardLayout } from 'src/layouts/dashboard/layout';
import axios from 'axios';
import Cookies from 'js-cookie';
import { useRouter } from 'next/router';
import Head from 'next/head';
import Script from 'next/script';
const Page = () => {
  const router = useRouter();
  const [aadhaarNumber, setAadhaarNumber] = useState('');
  const [otp, setOtp] = useState('');
  const [refId, setRefId] = useState('');
  const [isOtpSent, setIsOtpSent] = useState(false);
  const [isVerified, setIsVerified] = useState(false);
  const [loading, setLoading] = useState(false);
  const [accessToken, setAccessToken] = useState('');
  const [snackbarMessage, setSnackbarMessage] = useState('');
  const [openSnackbar, setOpenSnackbar] = useState(false);
 

  useEffect(() => {
    const storedToken = Cookies.get('authToken');
    const storedUser = Cookies.get('authUser') ? JSON.parse(Cookies.get('authUser')) : {};
    const fetchVerification = async () => {
      
      if(storedUser.is_Verified ===0){
        setIsVerified(false);
      }else{
        setAadhaarNumber(storedUser.aadhar);
        setIsVerified(true);
      }
    };

    fetchVerification();
  }, []);
 
  const handleSnackbarClose = () => {
    setOpenSnackbar(false);
  };

  const handleSendOtp = async () => {
    const storedToken = Cookies.get('authToken');
    const storedUser = Cookies.get('authUser') ? JSON.parse(Cookies.get('authUser')) : {}; 
   let isAdhaarExist = false;
    try{
      const response = await axios.post(`api/user/isAdhaarExist?userId=${storedUser.user_id}`, {
        "adhaar_no": aadhaarNumber
      },
      {
        headers: {
          'Authorization': `${storedToken}`
        }
      }
    );
     if(response.data.data === true){
      isAdhaarExist = true;
      setSnackbarMessage("Another User Already Exists For This Adhhar No.");
      setOpenSnackbar(true);
     }
    }
    catch (error) {
      console.error('Error verifying If Adhhar Exists:', error);
    }

    if(isAdhaarExist === false){
        setLoading(true);
        try {
          // Step 1: Authenticate
          const authResponse = await axios.post('/api/authenticate',{},
            {
              headers: {
                'x-api-key': 'key_live_ZXTpqxTQeyBBtGWzdE0xPntRZO2MVv5b',
                'x-api-secret': 'secret_live_ico2ngdDOHZzNfgeFc4OPryfthCdaikT',
                'x-api-version': 'v3.0#e5z12wlxa7rjlc',
              }
            }
          );
          const token = authResponse.data.access_token;
          setAccessToken(token);
    
          // Step 2: Send OTP
          const otpResponse = await axios.post('/api/sendOtp', {
            "@entity": "in.co.sandbox.kyc.aadhaar.okyc.otp.request",
            "aadhaar_number": aadhaarNumber,
            "consent": "Y",
            "reason": "For KYC"
          },
          {
            headers: {
              'authorization': `${token}`,
              'x-api-key': 'key_live_ZXTpqxTQeyBBtGWzdE0xPntRZO2MVv5b',
              'x-api-version': 'v3.0#e5z12wlxa7rjlc',
              'Content-Type': 'application/json',
            }
          }
        );
    
          setRefId(otpResponse.data.data.ref_id);
          setIsOtpSent(true);
          // Display Snackbar with message
          setSnackbarMessage(otpResponse.data.data.message);
          setOpenSnackbar(true);
        } catch (error) {
          setSnackbarMessage(error.response.data.message);
          setOpenSnackbar(true);
          console.error('Error sending OTP:', error);
        }
        setLoading(false);
      }   
  };

  const handleVerifyOtp = async () => {
    const storedToken = Cookies.get('authToken');
    const storedUser = Cookies.get('authUser') ? JSON.parse(Cookies.get('authUser')) : {};
    setLoading(true);
    try {
      // Step 3: Verify OTP
      const verifyResponse = await axios.post('/api/verifyOtp', {
        "@entity": "in.co.sandbox.kyc.aadhaar.okyc.request",
        "ref_id": refId,
        "otp": otp,
      },
      {
        headers: {
          'authorization': `${accessToken}`,
          'x-api-key': 'key_live_ZXTpqxTQeyBBtGWzdE0xPntRZO2MVv5b',
          'x-api-version': 'v3.0#e5z12wlxa7rjlc',
          'Content-Type': 'application/json',
        }
      }
    );

      if (verifyResponse.data.code === 200) {
        setIsVerified(true);
        
        const { split_address } = verifyResponse.data.data;
        const { house, street, landmark, dist,subdist,po, pincode, state ,vtc} = split_address;
      
        let addressParts = [];
      
        if (house) addressParts.push(house);
        if (street) addressParts.push(street);
        if (landmark) addressParts.push(landmark);
        if (vtc) addressParts.push(vtc);
        if (po) addressParts.push(po);
        if (dist) addressParts.push(dist);
        if (subdist) addressParts.push(subdist);
        if (state) addressParts.push(state);
        if (pincode) addressParts.push(pincode);
      
        const address = addressParts.join(', ');

        try{
          const updateKYCResponse = await axios.post(`api/user/updateKYC?userId=${storedUser.user_id}`, {
            'FullName': `${verifyResponse.data.data.name}`,
            "adhaar_no": aadhaarNumber,
            'imageBase64' : `${verifyResponse.data.data.photo_link}`,
            'Address' : address
          },
          {
            headers: {
              'Authorization': `${storedToken}`
            }
          }
        );
        storedUser.name = verifyResponse.data.data.name;
        storedUser.is_Verified = 1;
        storedUser.aadhar = aadhaarNumber;
        Cookies.set('authUser', JSON.stringify(storedUser),{ expires: 1, secure: true,  sameSite: 'Lax'});
        router.push(`/`);
        }
        catch (error) {
          console.error('Error verifying OTP:', error);
        }

      } else {
        console.error('OTP verification failed:', verifyResponse.data.message);
      }
    } catch (error) {
      setSnackbarMessage(error.response.data.message);
      setOpenSnackbar(true);
      console.error('Error verifying OTP:', error);
    }
    setLoading(false);
  };

  return (
    <Container maxWidth="sm">
      <Head>
        <title>KYC Verification</title>
        <meta name="viewport" content="initial-scale=1, width=device-width" />
        <meta name="description" content="Play Ludo on Bhaarat Ludo and win real cash prizes. Join now and enjoy the game! Explore both Bhaarat Ludo and Bharat Ludo for exciting gameplay." />
        <meta property="og:title" content="Bhaarat Ludo - Win Real Cash" />
        <meta property="og:description" content="Play Ludo on Bhaarat Ludo and win real cash prizes. Join now and enjoy the game! Explore both Bhaarat Ludo and Bharat Ludo for exciting gameplay." />
        <meta property="og:image" content="https://bhaaratludov2.blr1.cdn.digitaloceanspaces.com/backgroundsite.PNG.digitaloceanspaces.com/sitebackground.JPG" />
        <meta property="og:url" content="https://bhaaratludo.com/" />
        <link rel="canonical" href="https://bhaaratludo.com/" />
      </Head>
      <Script async src="https://www.googletagmanager.com/gtag/js?id=G-L966B58DGW"></Script>
      <Script
        id="google-analytics"
        dangerouslySetInnerHTML={{
          __html: `
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'G-L966B58DGW');
          `,
        }}
      />
      <Box display="flex" justifyContent="center" marginTop={2}>
      <Typography variant="h5" gutterBottom>
        KYC Verification
      </Typography>
      </Box>
      <Snackbar
        open={openSnackbar}
        autoHideDuration={2000}
        onClose={handleSnackbarClose}
        message={snackbarMessage}
        anchorOrigin={{ vertical: 'top', horizontal: 'center' }}
        style={{ marginTop: '360px' }} 
      />
     <Box mb={2}>
        <TextField
          label="Aadhaar Number"
          variant="outlined"
          fullWidth
          value={aadhaarNumber}
          onChange={(e) => setAadhaarNumber(e.target.value)}
          margin="normal"
          disabled={isOtpSent || isVerified}
          sx={{
            '& .MuiOutlinedInput-root': {
              '&:hover fieldset': {
                borderColor: 'blue',
              },
              '&.Mui-focused fieldset': {
                borderColor: 'white',
              },
            },
            '& .MuiInputLabel-root': {
              backgroundColor: 'white',
              padding: '0 8px',
            },
            '& .MuiInputLabel-shrink': {
              transform: 'translate(14px, -6px) scale(0.75)',
              transformOrigin: 'top left',
            },
          }}
          
        />
        {!isOtpSent && !isVerified && (
          <Box display="flex" justifyContent="center" marginTop={2} > 
          <Button
            variant="contained"
            color="primary"
            onClick={handleSendOtp}
            disabled={loading}
          >
            {loading ? 'Sending OTP...' : 'Send OTP'}
          </Button>
          </Box>
        )}
      </Box>
      {isOtpSent && !isVerified && (
        <Box mb={2}>
          <TextField
            label="OTP"
            variant="outlined"
            fullWidth
            value={otp}
            onChange={(e) => setOtp(e.target.value)}
            margin="normal"
            sx={{
              '& .MuiOutlinedInput-root': {
                '&:hover fieldset': {
                  borderColor: 'blue',
                },
                '&.Mui-focused fieldset': {
                  borderColor: 'white',
                },
              },
              '& .MuiInputLabel-root': {
                backgroundColor: 'white',
                padding: '0 8px',
              },
              '& .MuiInputLabel-shrink': {
                transform: 'translate(14px, -6px) scale(0.75)',
                transformOrigin: 'top left',
              },
            }}
          />
          <Box display="flex" justifyContent="center" marginTop={2} > 
          <Button
            variant="contained"
            color="primary"
            onClick={handleVerifyOtp}
            disabled={loading || !accessToken}
          >
            {loading ? 'Verifying OTP...' : 'Verify OTP'}
          </Button>
          </Box>
        </Box>
      )}
      {isVerified && (
        <Box display="flex" justifyContent="center" marginTop={5}> 
        <Typography variant="h6" color="green">
          User Verified Successfully!
        </Typography>
        </Box>
      )}
      
    </Container>
  );
};

Page.getLayout = (page) => (
  <DashboardLayout>
    {page}
  </DashboardLayout>
);

export default Page;
