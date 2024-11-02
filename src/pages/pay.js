import React, { useState, useEffect } from 'react';
import axios from 'axios';
import Head from 'next/head';
import Script from 'next/script';
import styled  from 'styled-components';
import Cookies from 'js-cookie';
import {Container,Box, TextField, Button, Grid, Typography, Dialog, DialogTitle, DialogContent, DialogContentText, DialogActions,Snackbar} from '@mui/material';
import { Layout as DashboardLayout } from 'src/layouts/dashboard/layout';

// Custom styled components for the notification dialog
const NotificationDialog = styled(Dialog)`
  .MuiPaper-root {
    background: linear-gradient(to bottom, #f7f7f7, #fff);
  }
`;

const NotificationDialogTitle = styled(DialogTitle)`
  color: BLUE;
`;

const NotificationDialogContentText = styled(DialogContentText)`
  color: black;
`;

 

const Page = () => {

    const storedToken = Cookies.get('authToken');
    const storedUser = Cookies.get('authUser') ? JSON.parse(Cookies.get('authUser')) : {};
    const [dialogOpen, setDialogOpen] = useState(false);
    const [errorMessage, setErrorMessage] = useState('');
     // Notification dialog state
    const [openNotification, setOpenNotification] = useState(true);
    const [amount, setAmount] = useState(100);
    const [snackbarMessage, setSnackbarMessage] = useState('');
    const [openSnackbar, setOpenSnackbar] = useState(false);

    const handleSnackbarClose = () => {
      setOpenSnackbar(false);
    };
  


    const handleAmountChange = (event) => {
      setAmount(event.target.value);
    };
  
    const handleButtonClick = (value) => {
      setAmount(value);
    };

    const handlePayClick  =  async () => {
      const numericAmount = parseFloat(amount);
      if (numericAmount < 10 || numericAmount > 2000) {
        setErrorMessage('Amount must be between ₹10 and 2,000');
        setDialogOpen(true);
      } else {
     

          axios.post('/api/payment/create_order', {
            phone_number  : storedUser.phone_number, // Replace with actual phone number if needed
            user_id: storedUser.user_id,
            Amount : amount
          }, {
            headers: {
              'Authorization': `${storedToken}`
            }
          })
          .then(response => {
            
            console.log('Paid the amount :', response.data);
            if (response.data.status) {
              // Redirect user to payment URL
              window.location.href = response.data.data.payment_url;
          } else {
              alert('Order creation failed: ' + response.data.msg);
          }
          })
          .catch(error => {
            setSnackbarMessage(error.response.data.message);
            setOpenSnackbar(true);
            console.error('Error creating order:', error.response.data.message );
          });


          
         // Handle the pay action here
      //    try {
      //      const response = await axios.post('/api/payment/create-order', orderData, {
      //          headers: {
      //              'Content-Type': 'application/json'
      //          }
      //      });
   
      //      const data = response.data;
      //      if (data.status) {
      //          // Redirect user to payment URL
      //          window.location.href = data.data.payment_url;
      //      } else {
      //          alert('Order creation failed: ' + data.msg);
      //      }
      //  } catch (error) {
      //      console.error('Error initiating payment:', error);
      //      alert('An error occurred. Please try again.');
      //  }
      }
    };
  
    const handleClose = () => {
      setDialogOpen(false);
    };
  
    
    return (
      <Container
        maxWidth="sm"
        sx={{
          marginTop: 4,
        }}
      >

        <Head>
        <title>Add Cash</title>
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
        <Typography variant="h6" gutterBottom>
          Choose amount to add
        </Typography>
        <TextField
          label="Enter Amount"
          type="number"
          variant="outlined"
          fullWidth
          value={amount}
          onChange={handleAmountChange}
          InputProps={{
            startAdornment: <Typography variant="h6" marginRight={1}>₹</Typography>,
          }}
          helperText="Min: 10, Max: 2000"
          margin="normal"
          sx={{ marginBottom: 5 }}
        />
        <Grid container spacing={2}>
          {[200, 500, 1000, 2000].map((value) => (
            <Grid item xs={6} sm={3} key={value}>
              <Button
                variant="contained"
                fullWidth
                onClick={() => handleButtonClick(value)}
              >
                ₹{value}
              </Button>
            </Grid>
          ))}
        </Grid>
        <Grid container spacing={2} sx={{ marginTop: 2 }}>
          <Grid item xs={12}>
            <Button
              variant="contained"
              color="success"
              fullWidth
              onClick={handlePayClick}
            >
              PAY
            </Button>
          </Grid>
        </Grid>
  
        <Dialog
          open={dialogOpen}
          onClose={handleClose}
          sx={{
            '& .MuiDialog-paper': {
              backgroundColor: '#f8d7da',
              border: '1px solid #f5c6cb',
              borderRadius: '8px',
            },
          }}
        >
          <DialogTitle sx={{ backgroundColor: '#f5c6cb', color: '#721c24' }}>
            Error
          </DialogTitle>
          <DialogContent>
            <DialogContentText sx={{ color: '#721c24' }}>
              {errorMessage}
            </DialogContentText>
          </DialogContent>
          <DialogActions>
            <Button onClick={handleClose} sx={{ color: '#721c24' }}>
              OK
            </Button>
          </DialogActions>
        </Dialog>
        <NotificationDialog
        open={openNotification}
        onClose={() => setOpenNotification(false)}
        aria-labelledby="notification-dialog-title"
        aria-describedby="notification-dialog-description"
       >
         <NotificationDialogTitle id="notification-dialog-title"> </NotificationDialogTitle>
        <DialogContent>
          <NotificationDialogContentText id="notification-dialog-description">
           
          <Typography variant="h6" gutterBottom>
          {/* To deposit more than 300 Use  */}

           We are Facing Technical Issue while Adding Payment. We be fixed Soon. Thank You
          </Typography>

          {/* <Box display="flex" flexDirection="column" alignItems="center" marginTop={4}>
              <Box>
                <svg viewBox="0 0 512 512" width="400" height="150" transform="scale(0.5)" xmlns="http://www.w3.org/2000/svg" fill-rule="evenodd" clip-rule="evenodd" stroke-linejoin="round" stroke-miterlimit="2"><g transform="matrix(.6782 0 0 .6782 1.226 120.628)"><clipPath id="prefix__a"><path d="M0 0h752v400H0z"/></clipPath><g clip-path="url(#prefix__a)"><path d="M552 0H200C90 0 0 90 0 200s90 200 200 200h352c110 0 200-90 200-200S662 0 552 0z" fill="#fff" fill-rule="nonzero"/><path d="M552 16.2c24.7 0 48.7 4.9 71.3 14.5 21.9 9.3 41.5 22.6 58.5 39.5 16.9 16.9 30.2 36.6 39.5 58.5 9.6 22.6 14.5 46.6 14.5 71.3 0 24.7-4.9 48.7-14.5 71.3-9.3 21.9-22.6 41.5-39.5 58.5-16.9 16.9-36.6 30.2-58.5 39.5-22.6 9.6-46.6 14.5-71.3 14.5H200c-24.7 0-48.7-4.9-71.3-14.5-21.9-9.3-41.5-22.6-58.5-39.5-16.9-16.9-30.2-36.6-39.5-58.5-9.6-22.6-14.5-46.6-14.5-71.3 0-24.7 4.9-48.7 14.5-71.3 9.3-21.9 22.6-41.5 39.5-58.5 16.9-16.9 36.6-30.2 58.5-39.5 22.6-9.6 46.6-14.5 71.3-14.5h352M552 0H200C90 0 0 90 0 200s90 200 200 200h352c110 0 200-90 200-200S662 0 552 0z" fill="#3c4043" fill-rule="nonzero"/><g fill-rule="nonzero"><g fill="#3c4043"><path d="M358.6 214.1v60.6h-19.2V125.3h50.9c12.9 0 23.9 4.3 32.9 12.9 9.2 8.6 13.8 19.1 13.8 31.5 0 12.7-4.6 23.2-13.8 31.7-8.9 8.5-19.9 12.7-32.9 12.7h-31.7zm0-70.4v52.1h32.1c7.6 0 14-2.6 19-7.7 5.1-5.1 7.7-11.3 7.7-18.3 0-6.9-2.6-13-7.7-18.1-5-5.3-11.3-7.9-19-7.9h-32.1v-.1zM487.2 169.1c14.2 0 25.4 3.8 33.6 11.4 8.2 7.6 12.3 18 12.3 31.2v63h-18.3v-14.2h-.8c-7.9 11.7-18.5 17.5-31.7 17.5-11.3 0-20.7-3.3-28.3-10-7.6-6.7-11.4-15-11.4-25 0-10.6 4-19 12-25.2 8-6.3 18.7-9.4 32-9.4 11.4 0 20.8 2.1 28.1 6.3v-4.4c0-6.7-2.6-12.3-7.9-17-5.3-4.7-11.5-7-18.6-7-10.7 0-19.2 4.5-25.4 13.6l-16.9-10.6c9.3-13.5 23.1-20.2 41.3-20.2zm-24.8 74.2c0 5 2.1 9.2 6.4 12.5 4.2 3.3 9.2 5 14.9 5 8.1 0 15.3-3 21.6-9 6.3-6 9.5-13 9.5-21.1-6-4.7-14.3-7.1-25-7.1-7.8 0-14.3 1.9-19.5 5.6-5.3 3.9-7.9 8.6-7.9 14.1zM637.5 172.4l-64 147.2h-19.8l23.8-51.5-42.2-95.7h20.9l30.4 73.4h.4l29.6-73.4h20.9z"/></g><path d="M282.23 202c0-6.26-.56-12.25-1.6-18.01h-80.48v33l46.35.01c-1.88 10.98-7.93 20.34-17.2 26.58v21.41h27.59c16.11-14.91 25.34-36.95 25.34-62.99z" fill="#4285f4"/><path d="M229.31 243.58c-7.68 5.18-17.57 8.21-29.14 8.21-22.35 0-41.31-15.06-48.1-35.36h-28.46v22.08c14.1 27.98 43.08 47.18 76.56 47.18 23.14 0 42.58-7.61 56.73-20.71l-27.59-21.4z" fill="#34a853"/><path d="M149.39 200.05c0-5.7.95-11.21 2.68-16.39v-22.08h-28.46c-5.83 11.57-9.11 24.63-9.11 38.47s3.29 26.9 9.11 38.47l28.46-22.08a51.657 51.657 0 01-2.68-16.39z" fill="#fabb05"/><path d="M200.17 148.3c12.63 0 23.94 4.35 32.87 12.85l24.45-24.43c-14.85-13.83-34.21-22.32-57.32-22.32-33.47 0-62.46 19.2-76.56 47.18l28.46 22.08c6.79-20.3 25.75-35.36 48.1-35.36z" fill="#e94235"/></g></g></g></svg> 
              </Box>
              OR
              <Box>
                 <svg xmlns="http://www.w3.org/2000/svg" enable-background="new -164 191.6 512 193" width="100" height="96"   viewBox="-164 191.6 512 193" id="paytm"><g><path fill="#02b9ef" d="M229.8,243.2c2-1.6,3-2.4,4-3.2c13.9-11.8,31.7-10.5,43.6,3.5c1.2,1.4,1.8,1.5,3,0.3c0.8-0.9,1.7-1.6,2.5-2.5   c9.3-9.1,21.6-11.8,33.1-6.7c12.1,5.4,18.6,14.9,18.7,28.2c0.2,28.7,0.1,57.3,0.1,86c0,10.2-6.3,16.6-16.4,16.6c-4,0-8-0.3-12,0.1   c-4.1,0.4-5.3-0.9-5.3-5.2c0.2-28,0.1-56,0.1-84c0-1.2,0-2.3,0-3.5c-0.1-6.5-2.7-9.2-8.9-9.5c-5.6-0.3-9.5,3.1-10.1,8.8   c-0.1,1.3,0,2.7,0,4c0,24.2,0,48.3,0,72.5c0,10.6-6.1,16.8-16.7,16.7c-5.4-0.1-12.7,2.4-15.8-1.1c-2.7-3-0.9-10.1-0.9-15.4   c0-24.8,0-49.7,0-74.5c0-8.8-5.7-13.3-13.1-10.3c-4.6,1.9-6.1,5.6-6.1,10.4c0.1,23.2,0,46.3,0,69.5c0,1.8,0,3.7,0,5.5   c-0.3,9.7-6.5,15.8-16.1,15.9c-4,0.1-8-0.3-12,0.1c-4.3,0.4-5.6-0.8-5.5-5.4c0.2-39.3,0.1-78.6,0.1-118c0-1.7,0.1-3.3,0-5   c-0.2-2.2,0.7-2.9,2.9-2.9c9.2,0.1,18.3,0.1,27.5,0c2.3,0,3.4,0.6,3.2,3.1C229.5,239,229.7,240.6,229.8,243.2z"></path><path fill="#06306f" d="M17.8 297.4c0 13.7 0 27.3 0 41-.1 17.8-9.4 27-27.2 27.1-7.8 0-15.7.1-23.5 0-15.8-.2-27.4-10.7-28.2-26.5-.6-11.3-.7-22.7-.1-34 .8-16.2 13.2-27.6 29.6-27.8 4.3-.1 8.7 0 13 0 4.2-.1 5.8-2.5 5.7-6.5 0-4-1.8-5.8-5.8-5.6-4.5.1-9 .1-13.5 0-11-.2-17.1-6.2-17-17 0-4.4-2-10.3.9-12.9 2.5-2.2 8.2-.8 12.5-.8 11.2-.1 22.3 0 33.5 0 11.9 0 20 8.1 20.1 20.1C17.9 268.7 17.8 283.1 17.8 297.4zM-12.8 320.1c0-1.7 0-3.3 0-5 0-10.2 0-10.2-10.2-9.8-5.1.2-7.9 2.8-8 8.1-.1 4.2-.1 8.3 0 12.5.1 7.2 3.3 9.1 13.7 9.4 7.7.2 3.8-5.2 4.5-8.2C-12.4 324.9-12.9 322.4-12.8 320.1zM106.8 286.5c0 15.3.2 30.7-.1 46-.2 11.8-3 22.5-14.4 28.8-4.6 2.5-9.6 3.9-14.8 4-11.5.2-23 0-34.5.2-2.8 0-3.4-1-3.3-3.5.2-4.2-.1-8.3.1-12.5.2-8 6.3-14.1 14.3-14.4 5.2-.2 10.3-.1 15.5 0 4.2 0 6.5-1.7 6.5-6.2 0-4.6-2.2-6.2-6.4-6.3-7-.2-14 .8-20.9-1.2-11.9-3.5-20.6-13.4-20.9-25.7-.6-19.5-.2-39-.3-58.5 0-2.2.7-2.9 2.9-2.8 8.2.1 16.3.2 24.5 0 3.6-.1 3.1 1.9 3.1 4.1 0 14.7 0 29.3 0 44 0 6.4 3 9.8 8.6 10 6.6.2 9.5-2.5 9.5-9.2 0-14.8.1-29.7-.1-44.5 0-3.5.9-4.5 4.4-4.4 7.3.3 14.7.4 22 0 4-.2 4.6 1.3 4.5 4.8C106.7 254.9 106.8 270.7 106.8 286.5zM-148 309.2c0-16.3 0-32.7 0-49 0-16 9.8-26 25.9-25.8 10.5.1 21-1.2 31.4.8 13.3 2.6 21.7 12.9 21.8 26.6.1 14.5 0 29 0 43.5 0 18.2-10.7 29.3-28.9 29.8-5.5.2-11 .1-16.5 0-2.5-.1-3.6.7-3.5 3.4.2 4 .1 8 0 12-.2 8.6-6.3 14.8-14.8 14.9-5 .1-11.3 2.1-14.5-.8-3-2.7-.8-9.1-.9-13.9C-148.1 336.9-148 323-148 309.2zM-117.8 284.7c0 3.2 0 6.3 0 9.5 0 11.3 0 11.3 11.3 10.3 4.9-.4 7.2-2.8 7.3-7.7.1-5.6-.2-11.3.1-16.9.6-16.2-2.4-14.6-15.6-14.7-2.4 0-3.2.7-3.2 3.1C-117.7 273.7-117.8 279.2-117.8 284.7z"></path><path fill="#02b9ef" d="M135.1,309.4c0-13.3-0.1-26.7,0.1-40c0-3.1-0.7-4.4-4.1-4.3c-4.5,0.2-10.5,1.5-13-0.7   c-3.1-2.9-0.7-9.1-1.1-13.9c0-0.3,0-0.7,0-1c0-4.7-1.5-10.2,0.5-13.7s8.1-1.3,12.4-2.4c8.5-2.2,14.9-7.1,20.1-13.9   c3.6-4.6,8.1-7.9,13.9-9c3.1-0.6,5-0.2,4.8,3.8c-0.3,5.6,0,11.3-0.1,17c-0.1,2.4,0.8,3.2,3.2,3.1c4-0.1,8,0.1,12-0.1   c2.4-0.1,3.2,0.8,3.1,3.2c-0.1,8.2-0.1,16.3,0,24.5c0,2.3-0.6,3.5-3.1,3.2c-0.5-0.1-1,0-1.5,0c-4.4,0.4-10.5-2-12.8,1   c-2.2,2.8-0.8,8.6-0.8,13.1c0,27.2-0.1,54.3,0.1,81.5c0,3.8-1,5-4.8,4.7c-3.6-0.3-7.3,0-11-0.1c-10.8-0.4-17.9-7.7-17.9-18.5   C135.1,334.4,135.1,321.9,135.1,309.4z"></path></g></svg>
              </Box> 
             
          </Box> */}
          
           
           
          </NotificationDialogContentText>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setOpenNotification(false)} autoFocus>
            OK
          </Button>
        </DialogActions>
      </NotificationDialog>
      <Snackbar
        open={openSnackbar}
        autoHideDuration={2000}
        onClose={handleSnackbarClose}
        message={snackbarMessage}
        anchorOrigin={{ vertical: 'top', horizontal: 'center' }}
        style={{ marginTop: '465px' }} 
      />
      </Container>
      
    );

};


Page.getLayout = (page) => (
  <DashboardLayout>
    {page}
  </DashboardLayout>
);

export default Page;
