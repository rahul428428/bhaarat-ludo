import React , { useEffect, useState ,useCallback } from 'react';
import styled , {keyframes} from 'styled-components';
import Grid from '@mui/material/Grid';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import axios from 'axios';
import DiceLoader from './DiceLoader';
import io from 'socket.io-client';
import { useRouter } from 'next/router'; 
import Cookies from 'js-cookie';
import _ from 'lodash'; // Import lodash for debouncing

 
const fadeIn = keyframes`
  from {
    opacity: 0;
    transform: translateY(-10px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
`;


 
const ChallengeCardContainer = styled.div`
  display: flex;
  align-items: center;
  background-color: #f2f2f2;
  flexDirection: 'column',
  border-radius: 4px;
  box-shadow: 1px 1px 2px #ccc, 2px 2px 4px #aaa;
  animation: ${fadeIn} 0.5s ease forwards;
`;

const UserLogo = styled.img`
  width: 85%;
  height: 75%;
  box-shadow: 1px 1px 2px #ccc, 2px 2px 4px #aaa;border-color : red;
  border-radius: 50%;
`;



const Versus = styled.img`
  width: 80%;
  height: 90%;
`;

 

const Banknote = styled.img`
  width : 20px;
  height: 12px;
`;

const CloseButton = styled.button`
  background-color: red;
  color: white;
  border: none;
  border-radius: 0px 5px 0px 0px;
  width: 25px;
  height: 25px;
  cursor: pointer;
  font-size: 22px;
  display: flex;
  align-items: center;
  justify-content: center;
  top: 10px;
  right: 10px;
  &:hover {
    background-color: darkred;
  }
`;


const StartButton = styled.button`
  background-color: #067808;
  color: white;
  width : 70px;
  height: 25px;
  border: none;
  border-radius: 5px;
  // padding: 20px;
  cursor: pointer;
  margin-bottom : 5px;
  font-size: 10px;
  margin-right: 10px;
  font-weight : 700;
  &:hover {
    background-color: green;
  }
`;

const RejectButton = styled.button`
  background-color: #f0290e;
  color: white;
  height: 25px;
  width : 70px;
  border: none;
  border-radius: 5px;
  margin-bottom : 5px;
  // padding: 10px 20px;
  cursor: pointer;
  font-size: 10px;
  font-weight : 700;
  &:hover {
    background-color: darkred;
  }
`;

const ViewButton = styled.button`
  background-color: #324ea8;
  color: white;
  height: 25px;
  width : 70px;
  border: none;
  border-radius: 5px;
  margin-bottom : 5px;
  // padding: 10px 20px;
  cursor: pointer;
  font-size: 10px;
  font-weight : 700;
  &:hover {
    background-color: darkred;
  }
`;
 
 
 
const MyChallenge = ({ entry_fee, creator_username, prize_money, challenge_id, creator_id, phone_number, onDelete }) => {

  const [opponent, setOpponent] = useState(null);
  const router = useRouter();
  const [isAccepted, setIsAccepted] = useState(false);  // Add state to track acceptance
  const storedToken = Cookies.get('authToken');
  const storedUser = Cookies.get('authUser') ? JSON.parse(Cookies.get('authUser')) : {};
  const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
  useEffect(() => {

    // Function to play the notification sound
    const playNotificationSound = () => {
      const audio = new Audio('/sound/roomCodeSound.mp3');
      audio.play().catch((error) => {
        console.error('Failed to play sound:', error);
      });
    };

    // fetching mychallenge state from userssion api
    axios.get(`/api/session/getMyOpponent?userId=${storedUser.user_id}`, {
      headers: {
        'Authorization': `${storedToken}`
      }
    })
    .then((response) => {
      const  opponent  = response.data.myopponent;
      if (opponent) {
        setOpponent(opponent);
      }
    })
    .catch(error => {
      console.error('Error fetching  mychallenge state:', error);
    });

    const newSocket = io();
 
    newSocket.on('challengeRequestCreated', ({ challengeId, userId, requesting_username , user_avatar }) => {
      if (challengeId == challenge_id) {
        const newOpponent = { userId, requesting_username: requesting_username , user_avatar };
        setOpponent(newOpponent);
        playNotificationSound(); // Play the notification sound

        // setting myopponent state to userssion  did this on server side , no need here
        // axios.post(`/api/session/setMyOpponent?userId=${storedUser.user_id}`,{
        //   opponent : newOpponent
        // }, {
        //   headers: {
        //     'Authorization': `${storedToken}`
        //   }
        // })
        // .then((response) => {
        //   console.log(response.data);
        // })
        // .catch(error => {
        //   console.error('Error setting  myopponent state:', error);
        // });

      }
    });

    newSocket.on('challengeRequestDeleted', ({ challengeId }) => {
      if (challengeId == challenge_id) {
        setOpponent(null);


         // wrote this on backend server
        // clearing myopponent state to userssion 
        // axios.post(`/api/session/clearMyOpponent?userId=${storedUser.user_id}`,{},{
        //   headers: {
        //     'Authorization': `${storedToken}`
        //   }
        // })
        // .then((response) => {
        //   console.log(response.data);
        // })
        // .catch(error => {
        //   console.error('Error clearing  myopponent state:', error);
        // });
    

      }
    });

     // Fetch the acceptance state from the database when the component mounts
     axios.get(`/api/session/getActiveChallengeState?userId=${storedUser.user_id}`,{
      headers: {
        'Authorization': `${storedToken}`
      }
     })
     .then((response) => { 
      const data = response.data;
       if (response.data.isAccepted) {
         setIsAccepted(true);
       }
     })
     .catch(error => {
       console.error('Error fetching user session:', error);
     });

    return () => {
      newSocket.disconnect();
    };
  }, [challenge_id]);

  const handleStart = async() => {
    
    await delay(200); // Pause for 1 seconds (if opponent delete request and creator tries to start then to handle that case need to give some delay )
    
    console.log("opponent is", opponent);

    axios.post('/api/gamesession/create', {
      phone_number: storedUser.phone_number, // Replace with actual phone number if needed
      challenge_id: challenge_id,
      creator_id : creator_id,
      opponent_id : opponent.userId,
      creator_username : creator_username,
      opponent_username : opponent.requesting_username,
      fee : entry_fee,
      prize : prize_money
    }, {
      headers: {
        'Authorization': `${storedToken}`
      }
    })
    .then(response => {

      console.log('Game Session Created:', response.data);
      router.push(`/startchallenge/${challenge_id}`);
         
      // wrote this on backend server
         // accept the request and set isAccept = True in Usersessions table
        //  axios.post('/api/challenge/accept', {
        //    phone_number: storedUser.phone_number, // Replace with actual phone number if needed
        //    challengeId: challenge_id
        //  }, {
        //    headers: {
        //      'Authorization': `${storedToken}`
        //    }
        //  })
        //  .then(response => {
        //    console.log('Challenge accepted:', response.data);
        //    router.push(`/startchallenge/${challenge_id}`);
        //  })
        //  .catch(error => {
        //    console.error('Error creating challenge:', error.response.data.message);
        //  });
       
    })
    .catch(error => {
      console.error('Error creating Game Session:', error);
    });


  };
 
  const handleReject = () => {
    axios.post('/api/challenge/deleterequest', {
      challengeId: challenge_id,
      userId: opponent.userId,
      phone_number: storedUser.phone_number
    }, {
      headers: {
        'Authorization': `${storedToken}`
      }
    })
    .then((response) => {
      setOpponent(null);

      // if (response.status === 400)(

      // )
      

      // clearing myopponent state to userssion 
      axios.post(`/api/session/clearMyOpponent?userId=${storedUser.user_id}`,{},{
        headers: {
          'Authorization': `${storedToken}`
        }
      })
      .then((response) => {
        
        console.log(response.data);
      })
      .catch(error => {
        window.location.reload();
        console.error('Error clearing  myopponent state:', error);
      });
      
    })
    .catch(error => {
      window.location.reload();
      console.error('Error rejecting challenge request:', error.response.data.message);
    });
  };

  const handleDelete = () => {
    axios.post(`/api/challenge/delete/?creator_id=${creator_id}`, {
      phone_number: storedUser.phone_number
    }, {
      headers: {
        'Authorization': `${storedToken}`
      }
    })
    .then(() => {
      onDelete();
    })
    .catch(error => {
      console.error('Error deleting challenge:', error);
    });
  };

  const debouncedHandleStart = useCallback(_.debounce(handleStart, 4000), [opponent]); // Debounce with 300ms delay

  return (
  <Grid item xs={12} md={6} lg={3} sx={{padding : '10px'}} >  
    <ChallengeCardContainer>
    
      <Box
         sx={{
            height: '115px',
            width : '100%',
            display: 'flex',
            flexDirection: 'column',
            // border : '1px solid red',
          }}
      >
        <Box
         sx={{
            height: '22%',
            width : '100%',
            display: 'flex', 
            marginBottom : '2px',
            // border : '1px solid red',
            boxShadow: 'rgba(0, 0, 0, 0.1) 0px 1px 3px 0px, rgba(0, 0, 0, 0.06) 0px 1px 2px 0px'
          }}
        >
             <Box
              sx={{
                 height: '100%',
                 width : '135%',
                 display: 'flex',
                //  border : '1px solid blue'
               }}
             >  
               <Box
                 sx={{
                    
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    // border : '1px solid red',
                    marginLeft : '2%',
                    marginRight : '2%'
                  }}
                >
                  
                   <Typography  variant="h9" 
                      sx={{
                        fontFamily: 'Metropolis, sans-serif',
                        fontSize: '0.7rem',
                        fontWeight : '900',
                        color : '#00004d'
                      }}
                    >PLAYING  FOR</Typography>
                </Box>
                <Box
                 sx={{
                    alignItems: 'center',
                    justifyContent: 'center',
                    display: 'flex',
                    // border : '1px solid black'
                  }}
                >
                  <Banknote src="/assets/avatars/money.png" alt="Banknote" />  
                  <Typography  variant="h9" 
                      sx={{
                        fontFamily: 'Metropolis, sans-serif',
                        fontSize: '0.7rem',
                        fontWeight : '900',
                        alignItems: 'start',
                        color : '#00004d',
                        marginLeft : '3%',
                      }}
                    >{entry_fee}</Typography>
                </Box>
                
             </Box>
             
             <Box
              sx={{
                 height: '100%',
                 display: 'flex',
                //  border : '1px solid darkgreen'
               }}
             >
               <Box
                 sx={{
                    padding: '2px',
                    marginRight : '8px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    // border : '1px solid blue'
                  }}
                >
                  
                   <Typography  variant="h9" 
                      sx={{
                        fontFamily: 'Metropolis, sans-serif',
                        fontSize: '0.7rem',
                        fontWeight : '900',
                        alignItems: 'start',
                        color : '#00004d',
                       
                      }}
                    >PRIZE</Typography>
                </Box>
                <Box
                 sx={{
                    alignItems: 'center',
                    justifyContent: 'center',
                    display: 'flex'
                    // border : '1px solid black'
                  }}
                >
                  <Banknote src="/assets/avatars/money.png" alt="Banknote" />  
                  <Typography  variant="h9" 
                      sx={{
                        fontFamily: 'Metropolis, sans-serif',
                        fontSize: '0.7rem',
                        fontWeight : '900',
                        alignItems: 'start',
                        marginLeft : '2px',
                        marginRight : '5px',
                        color : '#00004d',
                      }}
                    >{prize_money}</Typography>
                    
                </Box>                 
             </Box>
             
             {!opponent && <Box>
                <CloseButton onClick={handleDelete}>×</CloseButton>
               </Box>
             }
                               
        </Box>
        
        <Box
         sx={{
            height:'70%',
            width: '100%',
            display: 'flex',
            // border : '1px solid pink',
          }}
        >
        
            <Box
             sx={{
               width : '33%',
               display: 'flex',
               flexDirection: 'column',
               alignItems: 'center',
               justifyContent: 'center'
             }}
            >
               <Box
                 sx={{
                   width: '50px',
                   height: '70%',
                   display: 'flex',
                   alignItems: 'center',
                   justifyContent: 'center'
                 }}
               >
                 <UserLogo src={storedUser.avatar} alt="User Logo" />
               </Box>  
                
               <Box
                 sx={{
                   width: '100px',
                   height: '30%',
                   display: 'flex',
                   alignItems: 'center',
                   justifyContent: 'center'
                 }}
               >
                    <Typography  variant="h9" 
                      sx={{
                        fontFamily: 'Metropolis, sens-serif',
                        fontSize: '0.8rem',
                        fontWeight : '600',
                        marginTop : '5px',
                        overflow: 'hidden',
                        textOverflow: 'ellipsis',
                        whiteSpace: 'nowrap',
                      }}
                    > {creator_username} </Typography>
               </Box>  
            </Box>

            <Box
             sx={{
               width : '33%', 
               display: 'flex',
               flexDirection: 'column',
               alignItems: 'center',
               justifyContent: 'center',
            //    border : '1px solid green',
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
                 <Versus src="/assets/avatars/versus.png" alt="User Logo" />
               </Box>  
                
            </Box>

            {/* <Box
             sx={{
               width : '33%', 
               display: 'flex',
               flexDirection: 'column',
               alignItems: 'center',
               justifyContent: 'center',
               border : '1px solid green',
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
                 <UserLogo src="/assets/avatars/avatar-fran-perez.png" alt="User Logo" />
               </Box>  
                
               <Box
                 sx={{
                   width: '80px',
                   height: '30%',
                   display: 'flex',
                   alignItems: 'center',
                   justifyContent: 'center',
                 }}
               >
                    <Typography  variant="h9" 
                      sx={{
                        fontFamily: 'Metropolis, sens-serif',
                        fontSize: '0.8rem',
                        fontWeight : '600',
                        marginTop : '5px',
                      }}
                    > user_23 </Typography>
               </Box>  
            </Box> */}
            

            {opponent ? (
              <Box sx={{ width: '33%', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
                <Box sx={{ width: '50px', height: '70%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <UserLogo src= {opponent.user_avatar} alt="User Logo" />
                </Box>
                <Box sx={{ width: '80px', height: '30%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <Typography variant="h9" 
                    sx={{ fontFamily: 'Metropolis, sens-serif', fontSize: '0.8rem', fontWeight: '600', marginTop: '5px', overflow: 'hidden',
                        textOverflow: 'ellipsis',
                        whiteSpace: 'nowrap',}}>
                    {opponent.requesting_username}
                  </Typography>
                </Box>
              </Box>
            ) : (
              <Box  sx={{
                 width : '33%', 
                 display: 'flex',
                 flexDirection: 'column',
                 alignItems: 'center',
                 justifyContent: 'center',
                //  border : '1px solid green',
               }}>
                <DiceLoader/> 
              </Box>
            )}
            
        </Box> 
        
        {opponent && (
          <Box sx={{ height: '60%', width: '100%', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
            {isAccepted ? (
              <Box sx={{ justifyContent: 'center' }}>
                <ViewButton onClick={() => router.push(`/startchallenge/${challenge_id}`)}>View</ViewButton>
              </Box>
            ) : (
              <Box sx={{ justifyContent: 'center' }}>
                <StartButton onClick={debouncedHandleStart}>START</StartButton>
                <RejectButton onClick={handleReject}>REJECT</RejectButton>
              </Box>
            )}
          </Box>
        )}     
      </Box>
    </ChallengeCardContainer>
  </Grid>    
  );
};

export default MyChallenge;