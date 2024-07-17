import PropTypes from 'prop-types';
import NextLink from 'next/link';
import { Box, Typography, Unstable_Grid2 as Grid } from '@mui/material';
import { Logo } from 'src/components/logo';
import DiceLoader from 'src/components/DiceLoader';
import DiceLoader2 from 'src/components/DiceLoader2';

// TODO: Change subtitle text

export const Layout = (props) => {
  const { children } = props;

  return (
    <Box
      component="main"
      sx={{
        display: 'flex',
        marginTop: '-80px',
        flex: '1 1 auto',
      }}
    >
      <Grid
        container
        sx={{ flex: '1 1 auto' }}
      >
        <Grid
          xs={12}
          lg={6}
          sx={{
            backgroundColor: 'background.paper',
            display: 'flex',
            flexDirection: 'column',
            position: 'relative'
          }}
        >
          <Box
            component="header"
            sx={{
              left: 0,
              p: 3,
              position: 'fixed',
              top: 0,
              width: '100%'
              // ,border : '1px solid red'
            }}
          >
            <Box
              component={NextLink}
              href="/"
              sx={{
                
                display: 'inline-flex',
                height: 32,
                width: 32
              }}
            >
          
            
          </Box>
            
          </Box>
          
          {children}
        </Grid>
        <Grid
          xs={12}
          lg={6}
          sx={{
            alignItems: 'center',
            background: 'radial-gradient(50% 50% at 50% 50%, #122647 0%, #090E23 100%)',
            color: 'white',
            display: 'flex',
            justifyContent: 'center',
            '& img': {
              maxWidth: '100%'
            }
          }}
        >
          <Box sx={{ p: 3 }}>

          <Typography
              align="center"
              color="inherit"
              sx={{
                fontSize: '44px',
                lineHeight: '32px',
                marginTop : '100px',
                mb: 1
              }}
              variant="h1"
            >
             {' '}
              <Box
                component="a"
                sx={{ color: 'yellow' }}
                target="_blank"
              >
                5% Commision Only
              </Box>
              <Box
                component="a"
                sx={{ color: '#02d10c' }}
                target="_blank"
              > 
              </Box>

            </Typography>
            

            <Typography
              align="center"
              color="inherit"
              sx={{
                fontSize: '24px',
                lineHeight: '32px',
                marginTop : '40px',
                mb: 1
              }}
              variant="h1"
            >
              Welcome to{' '}
              <Box
                component="a"
                sx={{ color: '#FF671F' }}
                target="_blank"
              >
                Bhaarat  
              </Box>
              <Box
                component="a"
                sx={{ color: '#02d10c' }}
                target="_blank"
              >
                  Ludo
              </Box>

            </Typography>
            <Box sx={{marginTop: '50px' , marginLeft : '-80px' }}>
            <DiceLoader/>
            </Box>  
            <Box sx={{marginLeft : '80px'}}>
            <DiceLoader2/>
            </Box>  
            <Typography 
              align="center"
              
              sx={{
                fontSize: '8px',
                lineHeight: '1.4',
                marginTop : '80px',
                color  : 'rgba(255, 255, 255, 0.5)',               
              }}
              
            >
              By continuing I agree that BhaaratLudo.
              may store and process my data in accordance with the 
               
               <a href = ""> Terms of Use,
               Privacy Policy</a>
               and that I am 18 years or older. 
                I am not playing from Assam, Odisha, Nagaland,
                 Sikkim, Meghalaya, Andhra Pradesh, or Telangana.
            </Typography>

            <img
              alt=""
              src=""
            />
            
          </Box>
          
          
        </Grid>
        
      </Grid>
    </Box>
  );
};

Layout.prototypes = {
  children: PropTypes.node
};