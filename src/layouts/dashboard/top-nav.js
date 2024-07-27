import PropTypes from 'prop-types';
import Bars3Icon from '@heroicons/react/24/solid/Bars3Icon';
import styled from 'styled-components';
import Typography from '@mui/material/Typography';
import WalletIcon from '@heroicons/react/24/solid/PlusIcon';
import {
  Avatar,
  Box,
  IconButton,
  Stack,
  SvgIcon,
  useMediaQuery
} from '@mui/material';
import { alpha } from '@mui/material/styles';
import { usePopover } from 'src/hooks/use-popover';
import { AccountPopover } from './account-popover';
import { useState, useEffect } from 'react';
import io from 'socket.io-client';
import axios from 'axios';
import Cookies from 'js-cookie';
import {useRouter} from 'next/router';
import { Logo } from 'src/components/logo';
import useUserStatus from 'src/hooks/useUserStatus';


const SIDE_NAV_WIDTH = 280;
const TOP_NAV_HEIGHT = 64;

const Banknote = styled.img`
   width : 30px;
   height : 15px;
`;

export const TopNav = (props) => {
  const { onNavOpen } = props;
  const lgUp = useMediaQuery((theme) => theme.breakpoints.up('lg'));
  const accountPopover = usePopover();
  const storedToken = Cookies.get('authToken');
  const storedUser = Cookies.get('authUser') ? JSON.parse(Cookies.get('authUser')) : {};
  const [cash, setCash] = useState(0);
  const router = useRouter();
  useUserStatus(storedUser.user_id,storedToken);
  useEffect(() => {
    const fetchBalance = async () => {
      try {
        const response = await axios.get(`/api/user/totalbalance?userId=${storedUser.user_id}`, {
          headers: {
            'Authorization': `${storedToken}`
          }
        });

        console.log("here in startchallenge",response.data.totalbal);

        if (response.data.totalbal < 0) {
          const respns = await axios.get(`/api/user/withdrawal?userId=${storedUser.user_id}`, {
            headers: {
              'Authorization': `${storedToken}`
            }
          });
          setCash(respns.data.withdrawal);
        } else {
          setCash(response.data.totalbal)
        }   
        
      } catch (error) {
        if (error.response.status === 401) {
          // Update the cookie with the new avatar
          router.push('/auth/login');
        }
        console.error('Error fetching balance:', error);
      }
    };

    fetchBalance();

    const socket = io();  
 

    socket.on('balanceUpdate', (data) => {
      if (data.userId == storedUser.user_id) {
        setCash(data.totalbal);
      }
    });

    return () => {
      socket.disconnect();
    };
  }, [cash]);


   const handleCash =()=>{
      router.push('/pay');
   }

   const handleClick = () => {
    router.push('/'); // Navigate to the home page
  };
  

  return (
    <>
      <Box
        component="header"
        sx={{
          backdropFilter: 'blur(6px)',
          backgroundColor: (theme) => alpha(theme.palette.background.default, 0.8),
          position: 'sticky',
          left: {
            lg: `${SIDE_NAV_WIDTH}px`
          },
          top: 0,
          width: {
            lg: `calc(100% - ${SIDE_NAV_WIDTH}px)`
          },
          zIndex: (theme) => theme.zIndex.appBar
        }}
      >
        <Stack
          alignItems="center"
          direction="row"
          justifyContent="space-between"
          spacing={2}
          sx={{
            minHeight: TOP_NAV_HEIGHT,
            px: 2,
            marginLeft : "-2%",
            
          }}  
        >
          <Stack
            alignItems="center"
            direction="row"
          >
            
            
            {!lgUp && (
              <IconButton onClick={onNavOpen}>
                <SvgIcon fontSize="large" >
                  <Bars3Icon   />
                </SvgIcon>
              </IconButton>
            )}

                 <Box
                     sx={{
                       display: 'flex',
                       flexDirection: 'column',
                       width: '90px',  // Set the desired width for the original rectangle
                       height: '25px', // Set the desired height for the original rectangle
                       marginLeft : "15%" ,
                     }}
                     onClick={handleClick}
                   >
                     {/* Upper Rectangle */}
                     <Box
                       sx={{
                         flex: 1,  // Takes half the height of the parent Box
                         width: '100%',
                         height: '40%',
                         
                          // Adds a border to separate the upper and lower parts
                       }}
                     >
                      <Typography fontSize="12px"    fontWeight="1000">
                       BHAARAT 
                      </Typography>
                     </Box>
                     {/* Lower Half */}
                     <Box
                       sx={{
                         flex: 1,  // Takes half the height of the parent Box
                         display: 'flex',
                       }}
                     >
                       {/* First Lower Rectangle (one-third of the lower half) */}
                       <Box
                         sx={{
                           flex: 1,
                           height: '25%',
                           marginLeft : "-12%" ,
                           marginTop : '-2%'
                             // Adds a border to separate the two lower rectangles
                         }}
                       >
                        <Logo/>
                       </Box>
                       {/* Second Lower Rectangle (two-thirds of the lower half) */}
                       <Box
                         sx={{
                           flex: 2,
                           height: '40%',
                           marginTop : '2%'
                         }}
                       >
                        <Typography fontSize="12px"    fontWeight="1000">
                         LUDO
                         </Typography>
                       </Box>
                     </Box>
                  </Box>
            
            {/* <Box sx={{
              height : '20px',
              
            }}>
              <Box sx={{ height : '19px',   marginLeft : "8%"}}>
               <Logo/>
              </Box>
               <Box sx={{
                height : '20px',
                display: "flex"
               }}>
              
                 <Box sx={{ marginLeft : "1%"}}>
                   <Typography fontSize="12px"   fontWeight="bold">
                    BHARAT 
                   </Typography>
                 </Box>
                 <Box sx={{    }}>
                   <Typography fontSize="12px"   fontWeight="bold">
                      LUDO
                   </Typography>
                 </Box>
               </Box>
            </Box> */}
           
          </Stack>
          
          
          <Stack
            alignItems="center"
            direction="row"
            spacing={2}
          >
            
          
           
          <Box 
                onClick={handleCash}
                sx={{
                height: '25px',
                display: 'flex',
                flexDirection: 'row',
                padding : '2px',
                borderRadius : '2px',
                boxShadow: 'rgba(60, 64, 67, 0.3) 0px 1px 2px 0px, rgba(60, 64, 67, 0.15) 0px 1px 3px 1px',
                cursor : 'pointer',
                // border : '1px solid red'
               }}
          > 
          <Box 
               sx={{
                width: '30px',
                height: '100%',
                padding : '5px',
                display : 'flex',
                marginLeft : '2px',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                // border : '1px solid red'
               }}
          >
             <Banknote src="/assets/avatars/money.png" alt="Banknote" />
          </Box>

          <Box 
               sx={{
                
                height: '100%',
                display : 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                //  border : '1px solid red'
               }}
          >

             <Typography  variant="h9" 
              sx={{
               fontFamily: 'Metropolis, sans-serif',
               fontSize: '0.5rem',
               fontWeight : '900',
               alignItems: 'start',
               marginTop : '3px',
               color : 'gray'
             }}
             >
              CASH
            </Typography>
            
            <Typography  variant="h9" 
              sx={{
               fontFamily: 'Metropolis, sans-serif',
               fontSize: '0.8rem',
               marginLeft : '2px',
               fontWeight : '900',
               alignItems: 'start',
               marginTop : '-4px'
             }}
             >
              {cash}
            </Typography>

          </Box>

          <Box 
               sx={{
                width : '25px',
                height: '100%',
                display : 'flex',
                // border: '1px  solid gray',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
               }}
          >
           <WalletIcon/>
          </Box>
         
          </Box>
             
            {/* <Tooltip title="Notifications">
              <IconButton>
                <Badge
                  badgeContent={4}
                  color="success"
                  variant="dot"
                >
                  <SvgIcon fontSize="small">
                    <BellIcon />
                  </SvgIcon>
                </Badge>
              </IconButton>
            </Tooltip> */}
            <Avatar
              onClick={accountPopover.handleOpen}
              ref={accountPopover.anchorRef}
              sx={{
                cursor: 'pointer',
                height: 35,
                width: 35
              }}
              src= {storedUser.avatar}
            />
          </Stack>
        </Stack>
      </Box>
      <AccountPopover
        anchorEl={accountPopover.anchorRef.current}
        open={accountPopover.open}
        onClose={accountPopover.handleClose}
      />
    </>
  );
};

TopNav.propTypes = {
  onNavOpen: PropTypes.func
};
