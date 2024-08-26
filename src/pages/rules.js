// pages/rules.js
import React from 'react';
import { Container, Typography, Box } from '@mui/material';
import { Layout as DashboardLayout } from 'src/layouts/dashboard/layout';
import Head from 'next/head';
import Script from 'next/script';

const Page = () => {
  return (
    <Container sx={{marginLeft : '2%', marginTop : '4%'}}>
      <Head>
        <title>Game Rules</title>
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
      <Typography variant="h5" gutterBottom>
        Game Rules:
      </Typography>
      <Box component="ol" sx={{ pl: 2 }}>
        <li>
          On winning both players have to update their results in the following manner:
          <Box component="ul" sx={{ pl: 2 }}>
            <li>If you have won the battle, select ‘I Won’ option and upload winning screenshot of the game.</li>
            <li>If you have lost the battle, select ‘I Lost’ option.</li>
            <li>If your battle is not started and your opponent doesn't want to play, select ‘Cancel’ option.</li>
          </Box>
        </li>
        <li>A player must have to record every game, and if any player is hacking or cheating in a game, please contact support with video proof.</li>
        <li>If your game is not started, and if you haven't played a single move yourself, please show us a recording of the game as proof. The game will be canceled only if you have recorded.</li>
        <li>If you don't have any proof against player cheating and error in the game, then you will be considered as lost for a particular battle.</li>
        <li>If you haven't moved a single pawn or no pawn is open yet, i.e. all pawns are at home, then your game will be cancelled.</li>
        <li>If your opponent leaves match purposely in starting or initial game, and the opponent doesn't have any valid proof of cancellation, you will be awarded a 50% win.</li>
      </Box>
      <Typography variant="h5" gutterBottom sx={{ mt: 4 }}>
        Commission Rates:
      </Typography>
      <Box component="ol" sx={{ pl: 2 }}>
        <li>10s% commission will be charged on the battle amount.</li>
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