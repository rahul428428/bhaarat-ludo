// pages/withdrawalsRequests.js

import React, { useEffect, useState } from 'react';
import {TextField, Button, Box, Card, CardContent, Pagination , Typography, Container, Grid, CircularProgress,Snackbar } from '@mui/material';
import axios from 'axios';
import { Layout as DashboardLayout } from 'src/layouts/dashboard/layout';
import Cookies from 'js-cookie';
import Dialog from '@mui/material/Dialog';
import DialogTitle from '@mui/material/DialogTitle';
import DialogContent from '@mui/material/DialogContent';
import DialogActions from '@mui/material/DialogActions';
import Alert from '@mui/material/Alert';
import { CopyToClipboard } from 'react-copy-to-clipboard';
import FileCopyIcon from '@mui/icons-material/ContentCopy';
import Image from 'next/image'; // Import the Image component from Next.js
import Head from 'next/head';
import Script from 'next/script';





const Page = () => {

  const storedToken = Cookies.get('authToken');
  const storedUser = Cookies.get('authUser') ? JSON.parse(Cookies.get('authUser')) : {}; 
  const [snackbarMessage, setSnackbarMessage] = useState('');
  const [openSnackbar, setOpenSnackbar] = useState(false);
  const [withdrawals, setWithdrawals] = useState([]);
  const [loading, setLoading] = useState(true);
  const [copied, setCopied] = useState(false);
  const [transactionIds, setTransactionIds] = useState({});
  const [page, setPage] = useState(1);
  const itemsPerPage = 8;
  const paginatedTransactions = withdrawals.slice((page - 1) * itemsPerPage, page * itemsPerPage);

  useEffect(() => {
    const fetchWithdrawals = async () => {

        try {
            const response = await axios.get(`/api/payment/getAllWithdrawals?userId=${storedUser.user_id}`,
              { headers: {
                'Authorization': `${storedToken}`
              }}
            );
            console.error('fetched withdrawal transactions request :', response.data);
            
            setWithdrawals(response.data);  
          } catch (error) {
           
            console.error('Error fetching withdrawal transactions request :', error);
          }  finally {
            setLoading(false);
          }

       
    };

    fetchWithdrawals();
  }, []);

  const formatDate = (timestamp) => {
    const date = new Date(timestamp);
    const options = { day: 'numeric', month: 'long', hour: '2-digit', minute: '2-digit' };
    return date.toLocaleDateString('en-GB', options).replace(',', '');
  };

  const handleCopy = () => {
    setCopied(true);
    setTimeout(() => setCopied(false), 3000);
  };

  const handlePageChange = (event, value) => {
    setPage(value);
  };

  const handleInputChange = (e, id) => {
    setTransactionIds({ ...transactionIds, [id]: e.target.value });
  };

  const handlePaidClick = async (id) => {
    const utrid = transactionIds[id];
    if (!utrid) {
      setSnackbarMessage("Enter Transaction ID");
      setOpenSnackbar(true); 
      return;
    }
    try {
     const response = await axios.post(`/api/payment/updateWithdrawalRequest?userId=${storedUser.user_id}`, {
        transactionId: id,
        UTRID : utrid
      }, {
        headers: {
          'Authorization': `${storedToken}`
        }
      });
      window.location.reload();
      setSnackbarMessage(response.data);
      setOpenSnackbar(true);
    } catch (error) {
      setSnackbarMessage(error.response.data.message);
      setOpenSnackbar(true);  
      console.error('Error updating transaction :', error);
    }
  };

  const handleSnackbarClose = () => {
    setOpenSnackbar(false);
  };

  if (loading) {
    return (
      <Container style={{ marginTop : '30%' , marginLeft : '34%' }}>
        <CircularProgress />
      </Container>
    );
  }

  return (
    <Container>
      <Head>
        <title>Withdraw Requests</title>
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
      <Box display="flex" justifyContent="center" marginTop={2} marginBottom={2}>  
      <Typography variant="h5" component="h1" gutterBottom>
        Withdrawal Requests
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
      {!withdrawals.length == 0 && 
       <Pagination
             count={Math.ceil(withdrawals.length / itemsPerPage)}
             page={page}
             onChange={handlePageChange}
             color="primary"
             sx={{ marginBottom: '14px',display: 'flex', justifyContent: 'center', mt: 1 }}
       />
      }

      <Grid container spacing={3}>
        {  withdrawals.length === 0 ? (
        <Box display="flex" flexDirection="column" marginLeft={14} marginTop={4}>
          <Image src="/assets/icons/withdrawrequest.png" alt="No History" width={200} height={200} />
          <Typography variant="h6" color="textSecondary" marginTop={4}>
            No Withdrawal Requests 
          </Typography>
         </Box>
       ) :  (paginatedTransactions.map((withdrawal) => (
          <Grid item xs={12} sm={6} md={4} key={withdrawal.id}>
            <Card style={{ backgroundColor: '#f6e58d', borderRadius: '8px' }}>
              <Typography variant="h6" component="h2" style={{ backgroundColor: '#402E7A', color: '#fff', padding: '10px', borderRadius: '8px 8px 0 0' }}>
                {withdrawal.name}
              </Typography>
              <CardContent style={{ marginTop : '-5%' }}>
                <Typography color="text.secondary" style={{ fontWeight: '800',   color: '#333' }}>
                  UPI : <span style={{ marginLeft: '4px', color: 'blueviolet' }}>{withdrawal.upi_transaction_id}</span>
                  <CopyToClipboard text={withdrawal.upi_transaction_id} onCopy={handleCopy}>
                    <FileCopyIcon style={{ cursor: 'pointer', marginBottom: '-2%', marginLeft: '8px' }} />
                  </CopyToClipboard>
                </Typography>
                <Typography variant="body2" style={{fontWeight: '800', marginTop: '8px', color: '#333' }}>
                  AMOUNT : <span style={{  marginLeft: '4px', color: 'green' }}>₹{withdrawal.amount}</span>
                </Typography>
                <Typography variant="body2" color="text.secondary" style={{ fontWeight: '800', marginTop: '8px', color: '#333' }}>
                  TIME: <span style={{ color: 'red' }}>{formatDate(withdrawal.timestamp)}</span>
                </Typography>
                <TextField
                  label="Transaction ID"
                  type="number"
                  value={transactionIds[withdrawal.id] || ''}
                  onChange={(e) => handleInputChange(e, withdrawal.id)}
                  fullWidth
                  style={{ marginTop: '8px' , color: 'red'}}
                />
                <Button
                  variant="contained"
                  color="primary"
                  fullWidth
                  style={{ marginTop: '8px' }}
                  onClick={() => handlePaidClick(withdrawal.id)}
                >
                  Paid
                </Button>
              </CardContent>
            </Card>
          </Grid>
        )))}
      </Grid>
      <Snackbar
        open={copied}
        autoHideDuration={3000}
        onClose={() => setCopied(false)}
        message="UPI ID copied to clipboard"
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
