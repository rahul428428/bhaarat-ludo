import React , { useEffect,useState } from 'react';
import styled from 'styled-components';
import Grid from '@mui/material/Grid';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Cookies from 'js-cookie';
import axios from 'axios';
import io from 'socket.io-client';
import { useRouter } from 'next/router';
import Dialog from '@mui/material/Dialog';
import DialogTitle from '@mui/material/DialogTitle';
import DialogContent from '@mui/material/DialogContent';
import DialogActions from '@mui/material/DialogActions';
import Alert from '@mui/material/Alert';
import Button from '@mui/material/Button';
 
const ChallengeCardContainer = styled.div`
  display: flex;
  height : 65px;
  align-items: center;
  background-color: #f2f2f2;
  padding: 5px;
  border-radius: 4px;
  box-shadow: 1px 1px 2px #ccc, 2px 2px 4px #aaa;
`;

const UserLogo = styled.img`
  width: 80%;
  height: 100%;
  box-shadow: 1px 1px 2px #ccc, 2px 2px 4px #aaa;
  border-color: red;
  border-radius: 50%;
`;

const PlayButton = styled.button`
  background-color: ${(props) => (props.isActive ? 'green' : 'red')};
  color: white;
  margin-right : 5px;
  height : 10%;
  width: 100%;
  padding: 8px 16px;
  border: none;
  border-radius: 5px;
  cursor: pointer;
  font-size: 14px;
  justify-content: center;
  align-items: center;
  flex-grow: 1;
`;

const StartButton = styled.button`
  background-color: #5151b8;
  color: white;
  margin-right : 5px;
  height : 10%;
  width: 100%;
  padding: 8px 16px;
  border: none;
  border-radius: 5px;
  cursor: pointer;
  font-size: 14px;
  justify-content: center;
  align-items: center;
  flex-grow: 1;
`;

const Banknote = styled.img`
margin-left : -68%;
width : 25px;
height: 17px;
`;

const ChallengeCard = ({ challenge , activeChallengeId, setActiveChallengeId }) => {

  const storedToken = Cookies.get('authToken');
  const storedUser = Cookies.get('authUser') ? JSON.parse(Cookies.get('authUser')) : {};
  const router = useRouter();
  const [isAccepted, setIsAccepted] = useState(false);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [dialogMessage, setDialogMessage] = useState('');
  const [walletBalance,setWalletBakance] = useState(0);
  const isActive = activeChallengeId === challenge.challenge_id;
  const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

  // Function to play the notification sound
  const playNotificationSound = () => {
    const audio = new Audio('/sound/matchFoundSound.mp3');
    audio.play().catch((error) => {
      console.error('Failed to play sound:', error);
    });
  };

  useEffect(() => {

    //fetching Total balance of user
    const fetchBalance = async () => {
      try {
        const response = await axios.get(`/api/user/totalbalance?userId=${storedUser.user_id}`, {
          headers: {
            'Authorization': `${storedToken}`
          }
        });
        setWalletBakance(response.data.totalbal);
      } catch (error) {
        console.error('Error fetching balance:', error);
      }
    };

    fetchBalance();

    
  }, [challenge.challenge_id, setActiveChallengeId, storedToken]);
  
  useEffect(()=>{

    

    const fetchActiveChallengeState = async () => {
      
      try {
        const response = await axios.get(`/api/session/getActiveChallengeState?userId=${storedUser.user_id}`, {
          headers: {
            'Authorization': `${storedToken}`
          }
        });
        if (response.data.activeChallengeId === challenge.challenge_id) {
          setActiveChallengeId(response.data.activeChallengeId);
          setIsAccepted(response.data.isAccepted);
        }
      } catch (error) {
        console.error('Error fetching active challenge state:', error);
      }
    };

    fetchActiveChallengeState();

  },[]);

  useEffect(() => {
    const socket = io();

    // Listen for challenge rejection
    socket.on('challengeRequestDeleted', (data) => {
      if (data.challengeId === challenge.challenge_id) {
        setActiveChallengeId(null);
        setIsAccepted(false);

      // wrote this on backend
      //   axios.post(`/api/session/clearActiveChallengeState?userId=${storedUser.user_id}`, 
      //     { challengeId: challenge.challenge_id },
      //     {
      //       headers: {
      //         'Authorization': `${storedToken}`
      //       }
      //     } 
      //   )
      //  .catch(error => console.error('Error clearing active challenge :', error));


      } 
    });

    // Listen for challenge acceptance
    socket.on('challengeAccepted', (data) => { 
       
      if (data.challengeId === challenge.challenge_id && data.opponentId === storedUser.user_id) {
        console.log('accepted challenge now inside');
        setIsAccepted(true);
        playNotificationSound(); // Play the notification sound
        //Wrote this logic on server side now not required here
        // axios.post(`/api/session/setActiveChallengeState?userId=${storedUser.user_id}`,
        //   { challengeId: challenge.challenge_id, isAccepted: true },
        //    {
        //   headers: {
        //     'Authorization': `${storedToken}`
        //   }
        // })
        // .catch(error => console.error('Error setting active state challenge :', error));
      }
    });

    // Cleanup socket connection on component unmount
    return () => {
      socket.off('challengeRequestDeleted');
      socket.off('challengeAccepted');
      socket.disconnect();
    };
  }, [challenge.challenge_id, setActiveChallengeId]);

  const handlePlayClick = async() => {
   

    if (isActive) {
      await delay(200);
      axios.post('/api/challenge/deleterequest', {
        challengeId: challenge.challenge_id,
        userId: storedUser.user_id,
        phone_number : storedUser.phone_number
      }, {
        headers: {
          'Authorization': `${storedToken}`
        }
      })
      .then(() => {
        setActiveChallengeId(null);
        setIsAccepted(false);

        // wrote this logic on backend server
        // axios.post(`/api/session/clearActiveChallengeState?userId=${storedUser.user_id}`,
        //   {challengeId: challenge.challenge_id},
        //   {
        //     headers: {
        //       'Authorization': `${storedToken}`
        //     }
        //   }
        //  )
        // .catch(error => {
        //   console.error('Error setting active state challenge :', error)}
        // );

      })
      .catch(error => {
        if(  (error.response.status == 401) ){
          router.push('/auth/login');
        }   
      });
    } else {
      await delay(200);
      axios.post('/api/challenge/request', {
        challengeId: challenge.challenge_id,
        userId: storedUser.user_id,
        phone_number : storedUser.phone_number
      }, {
        headers: {
          'Authorization': `${storedToken}`
        }
      })
      .then(() => {
        setActiveChallengeId(challenge.challenge_id);

        
        //  wrote thid on backend server
        //isAccepted = false here i.e null,
        // axios.post(`/api/session/setActiveChallengeState?userId=${storedUser.user_id}`,
        //   { challengeId: challenge.challenge_id, isAccepted: null },
        //    {
        //   headers: {
        //     'Authorization': `${storedToken}`
        //   }
        // })
        // .catch(error =>  console.error('Error seeting active challenge state  :', error));


      })
      .catch(error => { 
        
      if(  (error.response.status == 401) ){
        router.push('/auth/login');
      }  
      
      setDialogMessage(error.response.data.message);
      setDialogOpen(true);
      
      });

    }

  };

  const handleStartClick = () => {
    
    axios.post(`/api/session/setRunningChallengeState?userId=${storedUser.user_id}`, 
      { challengeId: challenge.challenge_id },{
        headers: {
          'Authorization': `${storedToken}`
        }
      })
      .then((response) => {
        console.log(response.data);
      })
      .catch(error => {
        setDialogMessage(error.response.data.message);
        setDialogOpen(true);
        if(  (error.response.status == 401) ){
          router.push('/auth/login');
        }         
      });
    
      // wrote this on backend server
    //mark challenge as completed by opponent
    // axios.post('/api/challenge/complete', {
    //   phone_number: storedUser.phone_number, // Replace with actual phone number if needed
    //   challengeId: challenge.challenge_id
    // }, {
    //   headers: {
    //     'Authorization': `${storedToken}`
    //   }
    // })
    // .then(response => {
      
    //   console.log('Challenge marked completed:', response.data);
    // })
    // .catch(error => {
    //   if(  (error.response.status == 401) ){
    //     router.push('/auth/login');
    //   }   
    //   setDialogMessage(error.response.data.message);
    //   setDialogOpen(true);
    // });
   
    
    router.push(`/startchallenge/${challenge.challenge_id}`);  //finally redirect to startchallenge Page
  };
   
  const handleCloseDialog = () => {
    setDialogOpen(false);
  };
  
  return (
    <Grid item xs={12} md={6} lg={3} sx={{ padding: '10px' }}>
      <ChallengeCardContainer>
           <Box
             sx={{
               height: '50px',
               display: 'flex',
               width : '100%',
               flexDirection: 'column',
               alignItems: 'center',
               justifyContent: 'center',
              //  border : '1px solid green'
             }}
           >
             <Box
               sx={{
                 width: '50px',
                 height: '70%',
                 display: 'flex',
                 alignItems: 'center',
                 justifyContent: 'center',
               }}
             >
               <UserLogo src={challenge.avatar} alt="User Logo" />
             </Box>
   
             <Box
               sx={{
                 width : '100px',
                 height: '30%',
                 display: 'flex',
                 alignItems: 'center',
                 justifyContent: 'center',
                //  border : '1px solid red'
               }}
             >
               <Typography
                 variant="h9"
                 sx={{
                   fontFamily: 'Metropolis, sens-serif',
                   fontSize: '0.8rem',
                   fontWeight: '600',
                   marginTop: '0.5rem',
                   overflow: 'hidden',
                   textOverflow: 'ellipsis',
                   whiteSpace: 'nowrap',
                 }}
               >
                 {challenge.creator_username}
               </Typography>
             </Box>
           </Box>
   
           <Box
             sx={{
               height: '50px',
               display: 'flex',
               flexDirection: 'column',
               alignItems: 'center',
               justifyContent: 'center',
               borderColor: 'red',
               marginLeft: '2%',
             }}
           >
             <Box
               sx={{
                 width: '80px',
                 height: '50%',
                 display: 'flex',
                 borderColor: 'red',
               }}
             >
               <Typography
                 variant="h9"
                 sx={{
                   fontFamily: 'Metropolis, sans-serif',
                   fontSize: '0.9rem',
                   fontWeight: '800',
                   alignItems: 'start',
                   color: 'gray',
                 }}
               >
                 Fee
               </Typography>
             </Box>
             <Banknote src="/assets/avatars/money.png" alt="Banknote" />
             <Box
               sx={{
                 width: '80px',
                 height: '50%',
                 display: 'flex',
               }}
             >
               
   
               <Typography
                 variant="h9"
                 sx={{
                   fontFamily: 'Metropolis, sans-serif',
                   fontSize: '0.8rem',
                   fontWeight: '900',
                   alignItems: 'start',
                   marginLeft: '2px',
                   marginTop: '2px',
                 }}
               >
                 {challenge.entry_fee}
               </Typography>
             </Box>
           </Box>
   
           <Box
             sx={{
               height: '50px',
               display: 'flex',
               flexDirection: 'column',
               alignItems: 'center',
               justifyContent: 'center',
               borderColor: 'red',
             }}
           >
             <Box
               sx={{
                 width: '80px',
                 height: '50%',
                 display: 'flex',
                 borderColor: 'red',
               }}
             >
               <Typography
                 variant="h9"
                 sx={{
                   fontFamily: 'Metropolis, sans-serif',
                   fontSize: '0.9rem',
                   fontWeight: '800',
                   alignItems: 'start',
                   color: 'gray',
                 }}
               >
                 Prize
               </Typography>
             </Box>
             <Box>
               
             </Box>
             <Banknote  src="/assets/avatars/money.png" alt="Banknote" />
             <Box
               sx={{
                 width: '80px',
                 height: '50%',
                 display: 'flex',
                 borderColor: 'red',
               }}
             >
               
   
               <Typography
                 variant="h9"
                 sx={{
                   fontFamily: 'Metropolis, sans-serif',
                   fontSize: '0.8rem',
                   fontWeight: '900',
                   alignItems: 'start',
                   marginLeft: '2px',
                   marginTop: '2px',
                 }}
               >
                 {challenge.prize_money}
               </Typography>
             </Box>
           </Box>
   
           <Box
             sx={{
               height: '35px',
               display: 'flex',
               flexDirection: 'column',
               alignItems: 'center',
               justifyContent: 'center',
               borderColor: 'red',
               width: '100%',
             }}
           >
             {!isAccepted ? (
            <PlayButton isActive={isActive} onClick={handlePlayClick}>
              <Typography
                variant="h9"
                sx={{
                  fontSize: '0.6',
                  fontFamily: 'Metropolis, sans-serif',
                  fontWeight: '800',
                  alignItems: 'start',
                }}>
                {isActive ? 'Sent' : 'Play'}
              </Typography>
            </PlayButton>
          ) : (
            <StartButton onClick={handleStartClick}>
              <Typography
                variant="h9"
                sx={{
                  fontSize: '0.6',
                  fontFamily: 'Metropolis, sans-serif',
                  fontWeight: '800',
                  alignItems: 'start',
                }}>
                Start
              </Typography>
            </StartButton>
          )}

          <Dialog open={dialogOpen} onClose={handleCloseDialog} fullWidth maxWidth="sm">
             <DialogTitle>
               <Typography variant="h6" component="div" gutterBottom>
                 Notification
               </Typography>
             </DialogTitle>
             <DialogContent>
               <Alert severity="info" variant="outlined">
                 {dialogMessage}
               </Alert>
             </DialogContent>
             <DialogActions>
               <Button onClick={handleCloseDialog} color="primary" variant="contained">
                 OK
               </Button>
             </DialogActions>
           </Dialog>
         
        </Box>
      </ChallengeCardContainer>
    </Grid>
  );
};

export default ChallengeCard;