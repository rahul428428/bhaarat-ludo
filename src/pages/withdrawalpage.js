import { useState,useEffect , useCallback } from 'react';
import { TextField, Button, Container, Typography, Box , CircularProgress , Snackbar } from '@mui/material';
import axios from 'axios';
import { Layout as DashboardLayout } from 'src/layouts/dashboard/layout';
import Cookies from 'js-cookie';
import Dialog from '@mui/material/Dialog';
import DialogTitle from '@mui/material/DialogTitle';
import DialogContent from '@mui/material/DialogContent';
import DialogActions from '@mui/material/DialogActions';
import Alert from '@mui/material/Alert';
import Head from 'next/head';
import Script from 'next/script';
import _ from 'lodash';

const Page = () => {
  
  const storedToken = Cookies.get('authToken');
  const storedUser = Cookies.get('authUser') ? JSON.parse(Cookies.get('authUser')) : {};
  const [availableAmount, setAvailableAmount] = useState(0); // state to store the available amount
  const [upiID, setupiID] = useState(storedUser.upi_id || '');
  const [isEditingUpi, setIsEditingUpi] = useState(false);
  const [amount, setAmount] = useState('');
  const [loading, setLoading] = useState(true); // Track overall loading state
  const [dialogOpen, setDialogOpen] = useState(false);
  const [dialogMessage, setDialogMessage] = useState('');
  const [snackbarMessage, setSnackbarMessage] = useState('');
  const [openSnackbar, setOpenSnackbar] = useState(false);

  useEffect(() => {
    const fetchAvailableAmount = async () => {
      try {
        const response = await axios.get(`/api/user/withdrawal?userId=${storedUser.user_id}`,
          { headers: {
            'Authorization': `${storedToken}`
          }}
        );
        setLoading(false); // Set loading to false once data is fetched
        setAvailableAmount(response.data.withdrawal);  
      } catch (error) {
        setLoading(false); // Set loading to false once data is fetched
        console.error('Error fetching available amount:', error);
      }
    };

    fetchAvailableAmount();
  }, [storedUser.user_id]);

  const handleUpdateUpi = async () => {
    

    try {

      // Step 1: Authenticate
      const authResponse = await axios.post('api/authenticate',{},
        {
          headers: {
            'x-api-key': 'key_live_ZXTpqxTQeyBBtGWzdE0xPntRZO2MVv5b',
            'x-api-secret': 'secret_live_ico2ngdDOHZzNfgeFc4OPryfthCdaikT',
            'x-api-version': 'v3.0#e5z12wlxa7rjlc',
          }
        }
      );
      const token = authResponse.data.access_token;
      

      // Step 2: Verify UPI ID
      const UPIResponse = await axios.get(`/api/upi/${upiID}`, 
      {
        headers: {
          'authorization': `${token}`,
          'x-api-key': 'key_live_ZXTpqxTQeyBBtGWzdE0xPntRZO2MVv5b',
          'x-api-version': 'v3.0#e5z12wlxa7rjlc'  
        }
      }
    );
    
    console.log('UPIResponse  :', UPIResponse.data.data.name_at_bank);
    
    if(!UPIResponse.data.data.account_exists){
      setDialogOpen(true);
      setDialogMessage('Invalid UPI Id');
    } else {

      try {
        // Call API to update UPI ID
        
       const response =  await axios.post(`/api/user/updateUpi?userId=${storedUser.user_id}`, 
          { upiID: upiID,
            FullName : UPIResponse.data.data.name_at_bank
          },
          {
            headers: {
              'Authorization': `${storedToken}`
            }
          }
        );
         
        console.log("responde is",response);
        storedUser.upi_id = upiID;
        Cookies.set('authUser', JSON.stringify(storedUser),{ expires: 1, secure: true,  sameSite: 'Lax'});
        setDialogMessage(response.data);
        setDialogOpen(true);
        setIsEditingUpi(false);
      } catch (error) {
        setDialogMessage(error.response.data.message);
        setDialogOpen(true);
        console.error('Error updating UPI ID:', error);
      }

    }
     
    } catch (error) {
       
      console.error('Error Verify ID:', error);
    }
    
  };

  const handleWithdraw = async () => {
    
    try {
      // Call API to update UPI ID

      if (amount<100) {
        setSnackbarMessage("Minimum Withdrawal amount is 100");
        setOpenSnackbar(true);
      } else {

        const response =  await axios.post(`/api/payment/create-withdrawal?userId=${storedUser.user_id}`, 
          { upi_id: storedUser.upi_id,
            amount : amount
          },
          {
            headers: {
              'Authorization': `${storedToken}`
            }
          }
        );
        
        setSnackbarMessage(response.data);
        setOpenSnackbar(true);

      }
      
     
    } catch (error) {
      console.error('Error creating  withdrawal request :', error.response.data.message);
      setSnackbarMessage(error.response.data.message);
      setOpenSnackbar(true);
    }
    
  };

  const debouncedHandleWithdraw = useCallback(_.debounce(handleWithdraw, 3000), [amount, storedUser.user_id, storedToken]);

  const handleCloseDialog = () => {
    setDialogOpen(false);
  };

  const handleSnackbarClose = () => {
    setOpenSnackbar(false);
  };

  if (loading) {
    return (
      <Container maxWidth="sm" style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100vh' }}>
        <CircularProgress />
      </Container>
    );
  }

  return (
    <Container maxWidth="sm">
      <Head>
        <title>Withdrawal</title>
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
      <Typography variant="h6" gutterBottom>
        Withdraw Amount Available: ₹{availableAmount}
      </Typography>
      </Box>

      <Snackbar
        open={openSnackbar}
        autoHideDuration={2000}
        onClose={handleSnackbarClose}
        message={snackbarMessage}
        anchorOrigin={{ vertical: 'top', horizontal: 'center' }}
        style={{ marginTop: '465px' }} 
      />

      <Box   display="flex" alignItems="center">
        <TextField
          label="UPI ID"
          variant="outlined"
          value={upiID}
          onChange={(e) => setupiID(e.target.value)}
          margin="normal"
          disabled={!isEditingUpi && storedUser.upi_id}
          style={{
            width : '70%'
          }}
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
        
        <Button
          variant="contained"
          color="primary"
          onClick={isEditingUpi ? handleUpdateUpi : () => setIsEditingUpi(true)}
          disabled={loading}
          style={{
            width : '30%',
            marginLeft: '10px',
            height: '50px', // Adjust height as needed
            backgroundColor: isEditingUpi || !storedUser.upi_id ? 'green' : 'primary', // Adjust color as needed
            color: 'white'
          }}
        >
          {isEditingUpi || !storedUser.upi_id ? 'Update' : 'Edit'}
        </Button>
      </Box>
      <Box display="flex" justifyContent="center" marginTop={1} >
        <Typography variant="body2" color="textSecondary">
         Note: Your payment bank name should match your KYC name which is "{storedUser.name.toUpperCase()}"
        </Typography>
        </Box>
      <Box display="flex" justifyContent="center" marginBottom={2}>
       <TextField
         label="Enter Amount"
         variant="outlined"
         fullWidth
         type="number"
         InputProps={{
          startAdornment: <Typography variant="h6" marginRight={1}>₹</Typography>,
        }}
        helperText="Min: 100, Max: 20000"
         value= {amount}
         onChange={(e) => setAmount(e.target.value)}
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
      </Box>
      

      <Box display="flex" justifyContent="space-between" mb={2}>
        {[1000, 2000, 3000, 5000].map((value) => (
          <Button
            key={value}
            variant="contained"
            color="primary"
            onClick={() => setAmount(value.toString())}
            style={{ width: '22%' }}
          >
            ₹{value}
          </Button>
        ))}
      </Box>

      <Button
        variant="contained"
        color="success"
        onClick={debouncedHandleWithdraw}
        fullWidth
        disabled={loading}
      >
        Withdraw
      </Button>

      <Dialog open={dialogOpen} onClose={handleCloseDialog} fullWidth maxWidth="sm">
        <DialogTitle>
          <Typography variant="h6" component="div" gutterBottom>
            Notification
          </Typography>
        </DialogTitle>
        <DialogContent>
          <Alert severity="info" variant="outlined">
            {dialogMessage}
          </Alert>
        </DialogContent>
        <DialogActions>
          <Button onClick={handleCloseDialog} color="primary" variant="contained">
            OK
          </Button>
        </DialogActions>
      </Dialog> 

    </Container>
  );
};

Page.getLayout = (page) => (
    <DashboardLayout>
      {page}
    </DashboardLayout>
  );
  
export default Page;
  