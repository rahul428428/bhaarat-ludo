import React, { useState, useEffect } from 'react';
import axios from 'axios';
import Cookies from 'js-cookie';
import { useRouter } from 'next/router';
import { Container, Link , Typography, Box } from '@mui/material';
import { Layout as DashboardLayout } from 'src/layouts/dashboard/layout';
import WalletCard from 'src/components/WalletCard';
import AddIcon from '@mui/icons-material/Add';
import MoneyIcon from '@mui/icons-material/CurrencyRupee'; 
import Head from 'next/head';
import Script from 'next/script';

const Page = () => {
   
    const [depositCash, setDepositCash] = useState(0);
    const [winningCash, setWinningCash] = useState(0);
    const storedToken = Cookies.get('authToken');
    const storedUser = Cookies.get('authUser') ? JSON.parse(Cookies.get('authUser')) : {};
    const router = useRouter();
    useEffect(() => {

        // Fetch the deposit cash value from an API
        axios.get(`/api/user/wallet?userId=${storedUser.user_id}`, {
            headers: {
              'Authorization': `${storedToken}`
            }
          })
          .then((response) => {
            if (response.data.wallet < 0) {
              setDepositCash(0);
            } else {
              setDepositCash(response.data.wallet);
            }
          })
          .catch(error => {
            console.error('Error fetching  waller balance:', error);
          });
        
    
        // Fetch the winning cash value from an API
        axios.get(`/api/user/withdrawal?userId=${storedUser.user_id}`, {
            headers: {
              'Authorization': `${storedToken}`
            }
          })
          .then((response) => {
            console.log(response.data.withdrawal);
            setWinningCash(response.data.withdrawal);
          })
          .catch(error => {
            console.error('Error fetching  withdrawal balance:', error);
          });

      }, []);

      const handleWithdrawClick = () => {
        if (storedUser.is_Verified) {
          router.push('/withdrawalpage');
        } else {
          router.push('/KYCVerification');
        }
      };

      return (
        <div>
           <Head>
              <title>Wallet </title>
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
          <Container maxWidth="sm">
            <Box sx={{ marginTop: 4 }}>
              <Link href="#" underline="hover">
                <Typography variant="h6" sx={{ display: 'inline', verticalAlign: 'middle' }}>
                  Order History
                </Typography>
              </Link>
              <WalletCard 
                value={depositCash}
                label="DEPOSIT CASH"
                buttonText="ADD CASH"
                description="Can be used to play Tournaments & Battles. Cannot be withdrawn to Paytm or Bank."
                IconComponent={AddIcon}
                imageSrc="/assets/avatars/money.png"
                buttonColor="primary"
                buttonLink="/pay"
                bgColor = "#f26666"
              />
              <WalletCard 
                value={winningCash}
                label="WINNINGS CASH"
                buttonText={storedUser.is_Verified ? "WITHDRAW" : "VERIFY KYC"}
                description="Can be withdrawn to Paytm or Bank. Can be used to play Tournaments & Battles."
                IconComponent={MoneyIcon}
                imageSrc="/assets/avatars/money.png"
                buttonColor="green"
                onButtonClick={handleWithdrawClick}
                bgColor = "sandybrown"
              />
            </Box>
          </Container>
        </div>
      );
    

};


Page.getLayout = (page) => (
  <DashboardLayout>
    {page}
  </DashboardLayout>
);

export default Page;
