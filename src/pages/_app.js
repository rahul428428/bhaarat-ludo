import Head from 'next/head';
import Script from 'next/script';
import { CacheProvider } from '@emotion/react';
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
import { AdapterDateFns } from '@mui/x-date-pickers/AdapterDateFns';
import { CssBaseline } from '@mui/material';
import { ThemeProvider } from '@mui/material/styles';
import { AuthConsumer, AuthProvider } from 'src/contexts/auth-context';
import { useNProgress } from 'src/hooks/use-nprogress';
import { createTheme } from 'src/theme';
import { createEmotionCache } from 'src/utils/create-emotion-cache';
import 'simplebar-react/dist/simplebar.min.css';
import { useEffect } from 'react';
import { useRouter } from 'next/router';
import io from 'socket.io-client';
import Cookies from 'js-cookie';
import { messaging } from 'src/utils/firebase';
import { getToken  } from 'firebase/messaging';
import axios from 'axios';

  

const clientSideEmotionCache = createEmotionCache();
const SplashScreen = () => null;

const App = (props) => {

  const { Component, emotionCache = clientSideEmotionCache, pageProps } = props;

  const storedUser = Cookies.get('authUser') ? JSON.parse(Cookies.get('authUser')) : {};
  const storedToken = Cookies.get('authToken');
 
  

  useNProgress();

  const getLayout = Component.getLayout ?? ((page) => page);

  const theme = createTheme();
  const router = useRouter();

  useEffect(() => {
    const handleRouteChange = (url) => {
      window.gtag('config', 'G-L966B58DGW', {
        page_path: url,
      });
    };

    router.events.on('routeChangeComplete', handleRouteChange);
    return () => {
      router.events.off('routeChangeComplete', handleRouteChange);
    };
  }, [router.events]);

  useEffect(() => {
    const fetchData = async () => {
      await fetch('/api/socketio');
    };
    fetchData();
  }, [router]);

  async function requestPermission() {
    try {
      const permission = await Notification.requestPermission();
      // if (permission === "granted") {
        // Generate Token
        try {
          const token = await getToken(messaging, {
            vapidKey: "BNghv5WS_QY2lSinR18_byXaR7FVxyu63vd_cEao0HfY9Nf9tzVgWu595yze0gMBqN0-2iZTvT-pxeDyeYIdJNk",
          });
  
          if (token) {
            console.log("Token Gen", token);
            // Send this token to server (db)
            try {
              await axios.post(`/api/user/storeFcmToken?userId=${storedUser.user_id}`, {
                fcmToken: token,  // Use the generated token here
              }, {
                headers: {
                  'Authorization': `${storedToken}`,
                },
              });
              console.log('FCM token sent to the server successfully.');
            } catch (error) {
              console.error('Error sending FCM token to the server:', error);
            }
          } else {
            console.error('Failed to generate FCM token.');
          }
        } catch (error) {
          console.error('Error during getToken: ', error);
        }
      // } else if (permission === "denied") {
      //   alert("You denied the notification");
      // }
    } catch (error) {
      console.error('Error requesting notification permission:', error);
    }
  }

  useEffect(() => {
    
    // Req user for notification permission
    requestPermission();
  }, []);


  // useEffect(() => {
  //   const socket = io();

  //   // Retrieve stored user data from cookies
  //   const storedUser = Cookies.get('authUser') ? JSON.parse(Cookies.get('authUser')) : {};

  //   if (storedUser && storedUser.user_id) {
  //     // Emit user-active event with storedUser data
  //     socket.emit('user-active', storedUser);

  //     const handleVisibilityChange = () => {
  //       if (document.hidden) {
  //         socket.emit('user-inactive', storedUser.user_id);
  //       } else {
  //         socket.emit('user-active', storedUser);
  //       }
  //     };

  //     document.addEventListener('visibilitychange', handleVisibilityChange);

  //     return () => {
  //       socket.emit('user-inactive', storedUser.user_id);
  //       document.removeEventListener('visibilitychange', handleVisibilityChange);
  //       socket.disconnect();
  //     };
  //   }
  // }, []);



  return (
    <CacheProvider value={emotionCache}>
       <Head>
        <title>Bhaarat Ludo</title>
        <meta name="viewport" content="initial-scale=1, width=device-width" />
        <meta name="description" content="Play Ludo on Bhaarat Ludo and win real cash prizes. Join now and enjoy the game! Explore both Bhaarat Ludo and Bharat Ludo for exciting gameplay." />
        <meta property="og:title" content="Bhaarat Ludo - Win Real Cash" />
        <meta property="og:description" content="Play Ludo on Bhaarat Ludo and win real cash prizes. Join now and enjoy the game! Explore both Bhaarat Ludo and Bharat Ludo for exciting gameplay." />
        <meta property="og:image" content="https://bhaaratludov2.blr1.cdn.digitaloceanspaces.com/backgroundsite.PNG" />
        <meta property="og:url" content="https://bhaaratludo.com/" />
        <link rel="canonical" href="https://bhaaratludo.com/" />
        {/* Additional meta tags for SEO */}
        <meta name="robots" content="index, follow" />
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

      
       
      <LocalizationProvider dateAdapter={AdapterDateFns}>
      
        <AuthProvider>
          <ThemeProvider theme={theme}>
            <CssBaseline />
            <AuthConsumer>
              {
                (auth) => auth.isLoading
                  ? <SplashScreen />
                  : getLayout(<Component {...pageProps} /> )
              }
            </AuthConsumer>
          </ThemeProvider>
        </AuthProvider>
      </LocalizationProvider>
    </CacheProvider>
    
    
  );
};



export default App;
