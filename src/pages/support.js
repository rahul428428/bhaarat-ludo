// pages/support.js

import React from 'react';
import { Button, Container, Box } from '@mui/material';
import WhatsAppIcon from '@mui/icons-material/WhatsApp';
import { Layout as DashboardLayout } from 'src/layouts/dashboard/layout';
import EmailIcon from '@mui/icons-material/Email';
import Head from 'next/head';
import Script from 'next/script';

const Page = () => {
  return (
    <Container maxWidth="sm" style={{ textAlign: 'center', marginTop: '50px' }}>
      <Head>
        <title>Help & Support</title>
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
      <Box component="div">
        <img src="/assets/icons/customersupport.png" alt="Support" style={{ width: '100%', maxWidth: '300px', marginBottom: '30px' }} />
      </Box>
      <Box>
        <Button
          variant="contained"
          color="primary"
          startIcon={<WhatsAppIcon />}
          href="https://wa.me/916367650727"
          target="_blank"
          rel="noopener noreferrer"
          style={{ marginBottom: '20px', width: '100%' }}
        >
          Contact us on WhatsApp
        </Button>
      </Box>
      <Box>
        <Button
          variant="contained"
          color="secondary"
          startIcon={<EmailIcon />}
          href="mailto:borntowin428428@gmail.com"
          style={{ width: '100%' }}
        >
          Reach us via Email
        </Button>
      </Box>
    </Container>
  );
};

Page.getLayout = (page) => (
    <DashboardLayout>
      {page}
    </DashboardLayout>
  );
  
  export default Page;