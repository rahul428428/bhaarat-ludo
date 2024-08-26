import React, { useState, useEffect } from 'react';
import axios from 'axios';
import Cookies from 'js-cookie';
import { List, ListItem, ListItemText, Divider, Box, Typography, Pagination , CircularProgress  } from '@mui/material';
import { Layout as DashboardLayout } from 'src/layouts/dashboard/layout';
import styled from 'styled-components'; 
import Image from 'next/image'; // Import the Image component from Next.js
import Head from 'next/head';
import Script from 'next/script';

const TransactionContent = styled.div`
  display: flex;
  justify-content: space-between;
  width: 100%;
   margin-top : 10px;
`;

const DateTextContainer = styled.div`
  display: flex;
  flex-direction: column;
  
  font-size: 0.9rem;
  font-weight: 700;
  color: #00004d;
`;

const DateAmountContainer = styled.div`
  display: flex;
  justify-content: space-between;
  width: 45%;
`;

const DateText = styled.div`
   
  font-size: 1.4rem;
  font-weight: 700;
  color: #00004d;
 
`;

const AmountContainer = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
`;

const AmountText = styled.div`
  
  font-size: 1.1rem;
  font-weight: 700;
  color: ${(props) => (props.type === 'deposit' ? 'green' : 'red')};
  line-height : 2;
`;

const TransactionDetails = styled.div`
  display: flex;
  flex-direction: column;
  width: 100%;
  font-size: 0.9rem;
`;

const TransactionText = styled.div`
 
  font-size: 0.9rem;
  font-weight: 700;
  color: #00004d;
   
`;

const OrderIdText = styled.div`
  font-size: 0.7rem;
  font-weight: 400;
  color: #00004d;
  line-height : 2;
`;

const PendingText = styled.div`
  font-size: 0.7rem;
  font-weight: 400;
  color: red;
  line-height: 2;
`;

const FailureText = styled.div`
  font-size: 0.7rem;
  font-weight: 400;
  color: red;
  line-height: 2;
`;


const StyledDivider = styled(Divider)`
  margin-left: 16px;
  margin-right: 16px;
  margin-top : 15px;
  background-color: gray;
`;

const Page = () => {

  const storedToken = Cookies.get('authToken');
  const storedUser = Cookies.get('authUser') ? JSON.parse(Cookies.get('authUser')) : {};
  const [transactions, setTransactions] = useState([]);
  const [page, setPage] = useState(1);
  const [isLoading, setIsLoading] = useState(true); // Loading state
  const itemsPerPage = 8;

  useEffect(() => {
    fetchTransactions();
  }, []);

  const fetchTransactions = async () => {
    setIsLoading(true); // Set loading state to true before fetching data
    try {
      const response = await axios.get(`/api/payment/getTransactions?userId=${storedUser.user_id}`,{ 
        headers: {
        'Authorization': `${storedToken}`
      }});
      setTransactions(response.data);
    } catch (error) {
      console.error('Error fetching transactions:', error);
    } finally {
      setIsLoading(false); // Set loading state to false after fetching data
    }
  };

  const handlePageChange = (event, value) => {
    setPage(value);
  };

  const paginatedTransactions = transactions.slice((page - 1) * itemsPerPage, page * itemsPerPage);

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    const day = date.getDate();
    const month = date.toLocaleString('default', { month: 'short' });
    const time = date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    return (
      <DateTextContainer>
        <span>{`${day} ${month}`}</span>
        <span>{time}</span>
      </DateTextContainer>
    );
  };


  const formatAmount = (amount, type) => {
    const formattedAmount = `${type === 'deposit' ? '+' : '-'}${Math.floor(amount)}`;
    return (
      <AmountContainer>
        <img src="/assets/avatars/money.png" alt="Money Icon" style={{ width: 25, height: 14}} />
        <AmountText type={type}>{formattedAmount}</AmountText>
      </AmountContainer>
    );
  };

  return (
    <Box>
      <Head>
        <title>Transaction History</title>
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
          Transaction History
        </Typography>
      </Box>
      {isLoading ? (
        <Box display="flex" justifyContent="center" marginTop={4}>
          <CircularProgress />
        </Box>
      ) : transactions.length === 0 ? (
        <Box display="flex" flexDirection="column" alignItems="center" marginTop={4}>
          <Image src="/assets/icons/transactionHistory.png" alt="No History" width={200} height={200} />
          <Typography variant="h6" color="textSecondary" marginTop={4}>
            No Transaction History Yet
          </Typography>
        </Box>
      ) : (
        <>
          <Pagination
            count={Math.ceil(transactions.length / itemsPerPage)}
            page={page}
            onChange={handlePageChange}
            color="primary"
            sx={{ display: 'flex', justifyContent: 'center', mt: 2 }}
          />
          <List>
            {paginatedTransactions.map((transaction) => (
              <React.Fragment key={transaction.id}>
                <ListItem>
                  <TransactionContent>
                    <DateAmountContainer>
                      <DateText>{formatDate(transaction.timestamp)}</DateText>
                    </DateAmountContainer>
                    <TransactionDetails>
                      <TransactionText>
                        Cash {transaction.transaction_type === 'deposit' ? 'added' : 'withdrawn'} using UPI
                      </TransactionText>
                      {transaction.status === 'completed' ? (
                        <OrderIdText>TX-ID: {transaction.upi_transaction_id}</OrderIdText>
                      ) : transaction.status === 'pending' ? (
                        <PendingText>Pending</PendingText>
                      ) : transaction.status === 'cancelled' ? (
                        <FailureText>Failure</FailureText>
                      ) : null}
                    </TransactionDetails>
                    {formatAmount(transaction.amount, transaction.transaction_type)}
                  </TransactionContent>
                </ListItem>
                <StyledDivider />
              </React.Fragment>
            ))}
          </List>
        </>
      )}
    </Box>
  );
 


};


Page.getLayout = (page) => (
  <DashboardLayout>
    {page}
  </DashboardLayout>
);

export default Page;
