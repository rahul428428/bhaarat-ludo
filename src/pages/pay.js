import React, { useState, useEffect } from 'react';
import axios from 'axios';
import Head from 'next/head';
import Script from 'next/script';
import Cookies from 'js-cookie';
import {Container, TextField, Button, Grid, Typography, Dialog, DialogTitle, DialogContent, DialogContentText, DialogActions} from '@mui/material';
import { Layout as DashboardLayout } from 'src/layouts/dashboard/layout';
 

const Page = () => {

    const storedToken = Cookies.get('authToken');
    const storedUser = Cookies.get('authUser') ? JSON.parse(Cookies.get('authUser')) : {};
    const [dialogOpen, setDialogOpen] = useState(false);
    const [errorMessage, setErrorMessage] = useState('');
 
    const [amount, setAmount] = useState(100);

    const handleAmountChange = (event) => {
      setAmount(event.target.value);
    };
  
    const handleButtonClick = (value) => {
      setAmount(value);
    };

    const handlePayClick  =  async () => {
      const numericAmount = parseFloat(amount);
      if (numericAmount < 0 || numericAmount > 15000) {
        setErrorMessage('Amount must be between ₹10 and ₹15,000');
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
            console.error('Error creating order:', error.response );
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
          helperText="Min: 10, Max: 10000"
          margin="normal"
          sx={{ marginBottom: 5 }}
        />
        <Grid container spacing={2}>
          {[1000, 2000, 3000, 5000].map((value) => (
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
      </Container>
    );

};


Page.getLayout = (page) => (
  <DashboardLayout>
    {page}
  </DashboardLayout>
);

export default Page;
