import React, { useRef } from 'react';
import { Container, Typography, Box, Button } from '@mui/material';
import FullscreenIcon from '@mui/icons-material/Fullscreen';
import ReactPlayer from 'react-player';
import { Layout as DashboardLayout } from 'src/layouts/dashboard/layout';
import Head from 'next/head';
import Script from 'next/script';
 


const Page = () => {
    const videoUrl = "https://bhaaratludov3.blr1.cdn.digitaloceanspaces.com/video/howtoPlay.mp4"; // Replace this with your actual CDN video URL
  const playerRef = useRef(null);

  const openFullscreen = () => {
    const player = playerRef.current.getInternalPlayer();
    if (player.requestFullscreen) {
      player.requestFullscreen();
    } else if (player.mozRequestFullScreen) { /* Firefox */
      player.mozRequestFullScreen();
    } else if (player.webkitRequestFullscreen) { /* Chrome, Safari and Opera */
      player.webkitRequestFullscreen();
    } else if (player.msRequestFullscreen) { /* IE/Edge */
      player.msRequestFullscreen();
    }
    // Lock screen orientation to landscape
    if (screen.orientation && screen.orientation.lock) {
      screen.orientation.lock('landscape');
    }
  };

  return (
    <Container maxWidth="md" sx={{ my: 1}}>
      <Head>
        <title>How to play</title>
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
      
      <Box display="flex" justifyContent="center"   marginBottom={2}>
      <Typography variant="h4" component="h1" gutterBottom >
        How to Play  
      </Typography>
      </Box>
      <Box sx={{ position: 'relative', my: -9, display: 'flex', justifyContent: 'center' }}>
        <ReactPlayer ref={playerRef} url={videoUrl} controls width="100%" />
        <Button
          variant="contained"
          color="primary"
          onClick={openFullscreen}
          sx={{
            position: 'absolute',
            top: 380,
            zIndex: 1,
          }}
        >
          Fullscreen
        </Button>
      </Box>
      <Typography variant="body1" sx={{ marginTop: 19}}>
      <h4> PENALTY FOR WRONG UPDATES</h4>
            <ol>
              <li>Play fair and follow all rules.If violated any rules your id may get blocked  </li>  
              <li>If you put the wrong update on any match, you will be charged a penalty of 50 flat</li>
              <li>If you don't update the result after losing, you will be charged a penalty of 25 flat.</li>
            </ol>
      </Typography>
    </Container>
  );
};

Page.getLayout = (page) => (
    <DashboardLayout>
      {page}
    </DashboardLayout>
  );
  
  export default Page;
