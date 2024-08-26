import Head from 'next/head';
import Script from 'next/script';
import { Box, Container, Unstable_Grid2 as Grid } from '@mui/material';
import { Layout as DashboardLayout } from 'src/layouts/dashboard/layout';
import OpenBattle from 'src/components/OpenBattle';
import RunningBattle from 'src/components/RunningBattle';
import RunningChallenge from 'src/components/RunningChallenge';
import ChallengesList from 'src/components/ChallengesList';
import RunningChallengesList from 'src/components/RunningChallengeList';
import CreateBattle from 'src/components/CreateBattle';
import MyRunningChallenge from 'src/components/MyRunningChallenge';
import Cookies from 'js-cookie';
import React , { useEffect,useState } from 'react';
import axios from 'axios';
import io from 'socket.io-client';
import { useRouter } from 'next/router';
    
const Page = () => { 
  const [runningChallenge, setRunningChallenge] = useState(null);
  var storedToken = Cookies.get('authToken');
  var storedUser = Cookies.get('authUser') ? JSON.parse(Cookies.get('authUser')) : {};
  const router = useRouter();

  useEffect(() => {

   storedToken = Cookies.get('authToken');
   storedUser = Cookies.get('authUser') ? JSON.parse(Cookies.get('authUser')) : {};
  
    const fetchRunningChallengeState = async () => {
      try {
        const response = await axios.get(`/api/session/getRunningChallengeState?userId=${storedUser.user_id}`, {
          headers: {
            'Authorization': `${storedToken}`
          }
        });
       
       setRunningChallenge(response.data);
      } catch (error) {
        console.error('Error fetching running challenge state:', error);
      }

    };

    fetchRunningChallengeState();

    const socket = io();

      // Listen for closeOpponentRunningChallengeState event
      socket.on('closeRunningChallengeState', (data) => {
        
        if ( (data.userId != null) && (data.userId == storedUser.user_id)) {
          setRunningChallenge(null);
           
            router.reload();
          
          router.push('/');
          console.error('debugging', runningChallenge);
        } 
      });
    
  }, []);
 
  

return (  <>
       <Head>
        <title>Bhaarat Ludo</title>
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

       <CreateBattle/>
       {runningChallenge &&  (
        <MyRunningChallenge challenge={runningChallenge}/>
      )}
       <OpenBattle/>
       <ChallengesList/>
       <RunningBattle/>
       <RunningChallengesList/>
       <Box
         component="main"
         sx={{
           flexGrow: 1,
           py: 8
         }}
       >
         <Container maxWidth="xl">
           <Grid
             container
             spacing={3}
           >
             
             <Grid
               xs={12}
               sm={6}
               lg={3}
             >
                
             </Grid>
             <Grid
               xs={12}
               sm={6}
               lg={3}
             >
               
             </Grid>
             <Grid
               xs={12}
               sm={6}
               lg={3}
             >
               
             </Grid>
             <Grid
               xs={12}
               sm={6}
               lg={3}
             >
               
             </Grid>
              
             <Grid
               xs={12}
               md={6}
               lg={4}
             >
              
             </Grid>
             <Grid
               xs={12}
               md={6}
               lg={4}
             >
               
             </Grid>
             <Grid
               xs={12}
               md={12}
               lg={8}
             >
                
             </Grid>
           </Grid>
         </Container>
       </Box>
     </>
    );
};


Page.getLayout = (page) => (
  <DashboardLayout>
    {page}
  </DashboardLayout>
);

export default Page;
