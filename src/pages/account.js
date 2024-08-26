import Head from 'next/head';
import Script from 'next/script';
import { Box, Container, Stack, Typography, Unstable_Grid2 as Grid } from '@mui/material';
import { Layout as DashboardLayout } from 'src/layouts/dashboard/layout';
import { AccountProfile } from 'src/sections/account/account-profile';
import { AccountProfileDetails } from 'src/sections/account/account-profile-details';
import { useEffect } from 'react';
import { useRouter } from 'next/router';

const Page = () => {
  const router = useRouter();


  return (
    <>
      <Head>
        <title>Account</title>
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
      <Box
        component="main"
        sx={{
          flexGrow: 1,
          py: 4
        }}
      >
        <Container maxWidth="lg">
          <Stack spacing={3}>
            {/* <div>
              <Typography  variant="h4">
                Account
              </Typography>
            </div> */}
            <Box display="flex" justifyContent="center" marginTop={2}>
             <Typography variant="h4" gutterBottom>
             Account
             </Typography>
            </Box>
            <div>
              <Grid
                container
                spacing={3}
              >
                <Grid
                  xs={12}
                  md={6}
                  lg={4}
                >
                  <AccountProfile />
                </Grid>
                <Grid
                  xs={12}
                  md={6}
                  lg={8}
                >
                  <AccountProfileDetails />
                </Grid>
              </Grid>
            </div>
          </Stack>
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
