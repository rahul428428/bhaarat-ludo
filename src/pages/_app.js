import Head from 'next/head';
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

const clientSideEmotionCache = createEmotionCache();

const SplashScreen = () => null;

const App = (props) => {
  const { Component, emotionCache = clientSideEmotionCache, pageProps } = props;

  useNProgress();

  const getLayout = Component.getLayout ?? ((page) => page);

  const theme = createTheme();
  const router = useRouter();
  useEffect(() => {
    const fetchData = async () => {
      await fetch('/api/socketio');
    };
    fetchData();
  }, [router]);

  return (
    <CacheProvider value={emotionCache}>
       <Head>
        <title>Bhaarat Ludo</title>
        <meta name="viewport" content="initial-scale=1, width=device-width" />
        <meta name="description" content="Play Ludo and earn real cash with Bhaarat Ludo. Enjoy the classic game of Ludo with exciting cash prizes!" />
        <meta property="og:title" content="Bhaarat Ludo - Win Real Cash" />
        <meta property="og:description" content="Play Ludo and earn real cash with Bhaarat Ludo. Enjoy the classic game of Ludo with exciting cash prizes!" />
        <meta property="og:image" content="https://bhaaratludo.blr1.cdn.digitaloceanspaces.com/sitebackground.JPG" />
        <meta property="og:url" content="https://bhaaratludo.com/" />
        <link rel="canonical" href="https://bhaaratludo.com/" />
        {/* Additional meta tags for SEO */}
        <meta name="robots" content="index, follow" />
      </Head>

      
       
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
