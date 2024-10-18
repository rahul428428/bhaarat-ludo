// pages/startchallenge/[challenge_id].js

import React, {useState, useEffect, useCallback  } from 'react';
import styled , { keyframes , css  } from 'styled-components';
import Grid from '@mui/material/Grid';
import Box from '@mui/material/Box';
import Dialog from '@mui/material/Dialog';
import DialogTitle from '@mui/material/DialogTitle';
import DialogContent from '@mui/material/DialogContent';
import DialogContentText from '@mui/material/DialogContentText';
import DialogActions from '@mui/material/DialogActions';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import { Layout as DashboardLayout } from 'src/layouts/dashboard/layout';
import { useRouter } from 'next/router';
import axios from 'axios';
import io from 'socket.io-client';
import Cookies from 'js-cookie';
import _ from "lodash";


const Container = styled.div`
   
  padding: 20px;
  background-color: #f9f9f9;
`;

const Header = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-around;
  width: 100%;
  padding: 10px 0;
  border-bottom: 1px solid #ccc;
`;

const User = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
`;

const UserAvatar = styled.img`
  width: 50px;
  height: 50px;
  border-radius: 50%;
`;

const Username = styled.div`
  font-weight: bold;
  margin-top: 5px;
`;

const Prize = styled.div`
  display: flex;
  align-items: center;
  font-size: 1.5rem;
  font-weight: bold;
  color: green;
`;
 
const blinking = keyframes`
  0% { opacity: 1; }
  50% { opacity: 0.5; }
  100% { opacity: 1; }
`;

const Section = styled.div`
  width: 100%;
  padding: 10px;
  display : flex;
  flex-direction : column;
  align-items: center;
  justify-content : center;
  margin: 10px 0;
  background-color: white;
  border-radius: 5px;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
`;

const SectionTitle = styled.div`
  font-weight: bold;
  margin-bottom: 10px;
  text-align: center;
`;

const RoomCodeContainer = styled.div`
  padding: 20px;
  font-weight: bold;
  border-radius: 5px;
  background-color: #f54c14;
  color: blue;
  cursor: pointer;
`;


const Notification = styled.div`
  position: absolute;
  top: 35%;
  left: 50%;
  transform: translateX(-50%);
  background-color: green; /* Added transparency with 0.8 alpha */
  color: white;
  padding: 10px;
  border-radius: 5px;
  z-index: 1000; /* Ensure this is on top of all elements */
  display: ${(props) => (props.show ? 'block' : 'none')};
  transition: opacity 0.3s ease-in-out;
`;


const WaitingRoomCodeContainerText = styled.div`
  padding: 20px;
  font-weight: bold;
  font-size : 20px;
  border-radius: 5px;
  
  color: blue;
  ${(props) =>
    props.blinking &&
    css`
      animation: ${blinking} 1.5s infinite;
    `}
  text-align: center;
  
`;

const RoomCodeInput = styled.input`
  font-size: 30px;
  width: 50%;
  padding: 10px;
  margin: 10px 0;
  border: 1px solid #ccc;
  border-radius: 5px;
  margin-bottom: 20px;
`;

const SetRoomCodeButton = styled.button`
  padding: 10px 20px;
  background-color: green;
  color: white;
  border: none;
  border-radius: 5px;
  cursor: pointer;
  &:disabled {
    background-color: #aaa;
    cursor: not-allowed;
  }
  &:hover {
    background-color: darkgreen;
  }
`;

const RulesList = styled.ul`
  list-style-type: none;
  padding: 0;
  font-size: 0.9rem;
  margin-left : 10px;
`;

const RuleItem = styled.li`
  
  margin: 5px 0;
  display: flex;
  align-items: center;
   padding: 10px 0;
  border-bottom: 1px solid #ccc;
  &:last-child {
    border-bottom: none;
  }
`;

const MatchStatusSection = styled(Section)`
  display: flex;
  flex-direction: column;
  align-items: center;
`;

const MatchStatusOptions = styled.div`
  display: flex;
  justify-content: space-around;
  width: 100%;
  margin: 10px 0;
`;

const MatchStatusButton = styled.label`
  display: flex;
  align-items: center;
  cursor: pointer;
  font-size: 1rem;
`;

const MatchStatusInput = styled.input`
  margin-right: 5px;
`;

const PostResultButton = styled.button`
  padding: 10px 20px;
  background-color: red;
  color: white;
  border: none;
  border-radius: 5px;
  cursor: pointer;

  &:hover {
    background-color: darkred;
  }
`;


const ChallengeCardContainer = styled.div`
  display: flex;
  align-items: center;
  background-color: #ffff;
  flexDirection: 'column',
  border-radius: 4px;
  box-shadow: 1px 1px 2px #ccc, 2px 2px 4px #aaa;
`;

const UserLogo = styled.img`
  width: 80%;
  height: 90%;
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



const ScreenshotUploadInput = styled.input`
  width: 80%;
  padding: 10px;
  margin: 10px 0;
  border: 1px solid #ccc;
  border-radius: 5px;
`;
 

const CancelReasonInput = styled.textarea`
  width: 80%;
  padding: 10px;
  margin: 10px 0;
  border: 1px solid #ccc;
  border-radius: 5px;
`;
 
// Custom styled components for the notification dialog
const NotificationDialog = styled(Dialog)`
  .MuiPaper-root {
    background: linear-gradient(to bottom, #f7f7f7, #fff);
  }
`;

const NotificationDialogTitle = styled(DialogTitle)`
  color: BLUE;
`;

const NotificationDialogContentText = styled(DialogContentText)`
  color: red;
`;


const RunningChallenge = ({ creator_username, opponent_username,creator_avatar,opponent_avatar,fee, prize }) => {
    return (
      <Grid item xs={12} md={6} lg={3} sx={{ padding: '10px' }}>
        <ChallengeCardContainer>
          <Box
            sx={{
              height: '80px',
              width: '100%',
              display: 'flex',
              flexDirection: 'column',
            }}
          >
            <Box
              sx={{
                height: '30%',
                width: '100%',
                display: 'flex',
                marginBottom: '2px',
                boxShadow: 'rgba(0, 0, 0, 0.1) 0px 1px 3px 0px, rgba(0, 0, 0, 0.06) 0px 1px 2px 0px',
              }}
            >
              <Box
                sx={{
                  height: '100%',
                  width: '135%',
                  display: 'flex',
                }}
              >
                <Box
                  sx={{
                    width: '20%',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  <Typography
                    variant="h9"
                    sx={{
                      fontFamily: 'Metropolis, sans-serif',
                      fontSize: '0.7rem',
                      fontWeight: '900',
                      color: '#00004d',
                      marginLeft: '8%',
                    }}
                  >
                    FEE
                  </Typography>
                </Box>
                <Box
                  sx={{
                    alignItems: 'center',
                    justifyContent: 'center',
                    display: 'flex',
                  }}
                >
                  <Banknote src="/assets/avatars/money.png" alt="Banknote" />
                  <Typography
                    variant="h9"
                    sx={{
                      fontFamily: 'Metropolis, sans-serif',
                      fontSize: '0.7rem',
                      fontWeight: '900',
                      alignItems: 'start',
                      color: '#00004d',
                      marginLeft: '3%',
                    }}
                  >
                    {fee}
                  </Typography>
                </Box>
              </Box>
  
              <Box
                sx={{
                  height: '100%',
                  width: '35%',
                  display: 'flex',
                }}
              >
                <Box
                  sx={{
                    padding: '2px',
                    marginRight: '10px',
                    display: 'flex',
                  }}
                >
                  <Typography
                    variant="h9"
                    sx={{
                      fontFamily: 'Metropolis, sans-serif',
                      fontSize: '0.7rem',
                      fontWeight: '900',
                      alignItems: 'start',
                      color: '#00004d',
                    }}
                  >
                    PRIZE
                  </Typography>
                </Box>
                <Box
                  sx={{
                    alignItems: 'center',
                    justifyContent: 'center',
                    display: 'flex',
                  }}
                >
                  <Banknote src="/assets/avatars/money.png" alt="Banknote" />
                  <Typography
                    variant="h9"
                    sx={{
                      fontFamily: 'Metropolis, sans-serif',
                      fontSize: '0.7rem',
                      fontWeight: '900',
                      alignItems: 'start',
                      marginRight: '5px',
                      color: '#00004d',
                    }}
                  >
                    {prize}
                  </Typography>
                </Box>
              </Box>
            </Box>
  
            <Box
              sx={{
                height: '70%',
                width: '100%',
                display: 'flex',
              }}
            >
              <Box
                sx={{
                  width: '33%',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  justifyContent: 'center',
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
                  <UserLogo src={creator_avatar} alt="User Logo" />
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
                  <Typography
                    variant="h9"
                    sx={{
                      fontFamily: 'Metropolis, sens-serif',
                      fontSize: '0.8rem',
                      fontWeight: '600',
                      marginTop: '5px',
                    }}
                  >
                    {creator_username}
                  </Typography>
                </Box>
              </Box>
  
              <Box
                sx={{
                  width: '33%',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  justifyContent: 'center',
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
  
              <Box
                sx={{
                  width: '33%',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  justifyContent: 'center',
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
                  <UserLogo src={opponent_avatar} alt="User Logo" />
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
                  <Typography
                    variant="h9"
                    sx={{
                      fontFamily: 'Metropolis, sens-serif',
                      fontSize: '0.8rem',
                      fontWeight: '600',
                      marginTop: '5px',
                    }}
                  >
                    {opponent_username}
                  </Typography>
                </Box>
              </Box>
            </Box>
          </Box>
        </ChallengeCardContainer>
      </Grid>
    );
  };
  
  const StartChallenge = () => {
    const router = useRouter();
    const { challenge_id } = router.query;
    const [roomCode, setRoomCode] = useState('');
    const [matchStatus, setMatchStatus] = useState('');
    const [challengeData, setChallengeData] = useState(null);
    const [userId, setUserId] = useState(null); // New state to store user ID
    const [isRoomCodeSet, setIsRoomCodeSet] = useState(false);
    const [errorMessage, setErrorMessage] = useState('');
    const [openDialog, setOpenDialog] = useState(false);
    const [screenshot, setScreenshot] = useState(null);
    const [cancelReason, setCancelReason] = useState('');
    const [isPostResultDisabled, setIsPostResultDisabled] = useState(false);
    const [isMatchStatusOptionsDisabled, setIsMatchStatusOptionsDisabled] = useState(false);
    
    // Notification dialog state
    const [openNotification, setOpenNotification] = useState(true);

    const [showNotification, setShowNotification] = useState(false);

    // Function to handle copying room code
    const handleCopyRoomCode = () => {
      navigator.clipboard.writeText(roomCode).then(() => {
        setShowNotification(true);// Show the "Copied" message
        setTimeout(() => setShowNotification(false), 1000); // Hide after 2 seconds
      }).catch(err => {
        console.error("Failed to copy room code: ", err);
      });
    };

    // Function to play the notification sound
    const playNotificationSound = () => {
      const audio = new Audio('/sound/matchFoundSound.mp3');
      audio.play().catch((error) => {
        console.error('Failed to play sound:', error);
      });
    };

  
    const storedToken = Cookies.get('authToken');
    const storedUser = Cookies.get('authUser') ? JSON.parse(Cookies.get('authUser')) : null;
    

    const fetchMatchOption = async () => {
      try {
        const response = await axios.get(`/api/gamesession/getByChallengeId?challenge_id=${challenge_id}`);
        return response.data;
      } catch (error) {
        console.error("Error fetching match option:", error);
        return null;
      }
    };
    
    

    useEffect(() => {
      const loadInitialMatchOption = async () => {
        const savedMatchOption = await fetchMatchOption();
        console.log(" debbugiing load intila Matchoptioin" , savedMatchOption)
        if(savedMatchOption != null ){ 
         if ( savedMatchOption.creator_id != null && savedMatchOption.creator_status != null && storedUser.user_id === savedMatchOption.creator_id) {
           setMatchStatus(savedMatchOption.creator_status);
           setIsMatchStatusOptionsDisabled(true)
           setIsPostResultDisabled(true);
           setCancelReason(savedMatchOption.creator_cancel_reason);
         } else if (savedMatchOption.opponent_id != null && savedMatchOption.opponent_status != null && storedUser.user_id === savedMatchOption.opponent_id) {
           setMatchStatus(savedMatchOption.opponent_status);
           setIsMatchStatusOptionsDisabled(true)
           setIsPostResultDisabled(true);
           setCancelReason(savedMatchOption.opponent_cancel_reason);
        }
        }
      };
      
      loadInitialMatchOption();
    }, [challenge_id, storedUser, challengeData]);
    
    // useEffect(() => {
    //   const loadInitialPostResultClicked = async () => {
    //     const savedPostResultClicked = await fetchPostResultClicked();
    //     setPostResultClicked(savedPostResultClicked);
    //   };
    //   loadInitialPostResultClicked();
    // }, []);

  
    useEffect(() => {
        if (challenge_id) {
          axios
            .get(`/api/gamesession/getByChallengeId?challenge_id=${challenge_id}`)
            .then((response) => {
              setChallengeData(response.data);
            })
            .catch((error) => {
              console.error('Error fetching challenge data:', error.response?.data?.message || error.message);
            });
    
          setUserId(storedUser.user_id);
        }
      }, [challenge_id]);

      useEffect(() => {
        if (challenge_id) {
          axios
            .get(`/api/gamesession/getRoomCode?challengeId=${challenge_id}`)
            .then((response) => {
              setRoomCode(response.data.room_code);
              setIsRoomCodeSet(response.data.room_code !== null);
            })
            .catch((error) => {
              console.error('Error fetching room code:', error.response?.data?.message || error.message);
            });
        }
      }, [challenge_id]);

     
      useEffect(() => {
        const socket = io();
    
        socket.on('roomCodeUpdated', ({ challengeId, roomcode }) => {
          if (challenge_id == challengeId) {
            setRoomCode(roomcode);
            setIsRoomCodeSet(true);
            playNotificationSound(); // Play the notification sound
          }
        });
    
        return () => {
          socket.disconnect();
        };
      }, [challenge_id]);
    

 
  
      const handleSetRoomCode = () => {
        axios
          .post('/api/gamesession/setRoomCode', {
            roomcode: roomCode,
            phone_number: storedUser.phone_number,
            challengeId: challenge_id,
          },
          {
            headers: {
              'Authorization': `${storedToken}`
            }
          })
          .then((response) => {
            console.log(response.data);
            setIsRoomCodeSet(true);
          })
          .catch((error) => {
            if(  (error.response.status == 401) ){
              router.push('/auth/login');
            } 
            console.error('Error:', error);
          });
      };
  
      const handlePostResult = async () => {

        if (matchStatus === '') {
          setErrorMessage('Please update win , lose or cancel');
          setOpenDialog(true);
          return;
        }

        if (matchStatus === 'win' && !screenshot) {
            setErrorMessage('Please upload screenshot');
            setOpenDialog(true);
            return;
          }

        const formData = new FormData();
        formData.append('challengeId', challenge_id);
        formData.append('matchStatus', matchStatus);
        formData.append('cancelReason', cancelReason);
        if (screenshot) {
            formData.append('screenshot', screenshot);
        }
         
        try {
            const response = await axios.post(`/api/gamesession/updateResult?userId=${userId}`, formData, {
                headers: {
                    'Authorization': `${storedToken}`,
                    'Content-Type': 'multipart/form-data',
                },
            });
            setIsPostResultDisabled(true);
            setIsMatchStatusOptionsDisabled(true);
            console.log(response.data);
        } catch (error) {
          if(  (error.response.status == 401) ){
            router.push('/auth/login');
          } 
            console.error('Error:', error.response?.data?.message || error.message);
        }

        //finally redirect to home Page
        router.push(`/`);
    };

    const debouncedHandlePostResult = useCallback(
      _.debounce(() => {
        handlePostResult();
      }, 400),
      [matchStatus, screenshot, cancelReason]
    );

    const handleFileChange = async (e) => {
        
     const { name, files } = e.target;
        if (name === 'screenshot') {

          const file = files[0];
          if (file.size > 2 * 1048576) { // > 1.5MB error . 1 MB = 1048576 bytes
            setErrorMessage('The file size should be less than 2 MB.');
            setOpenDialog(true);
            return;
          }
          setScreenshot(file);
          } 
    };

     
    
       

    return (
      <Container>
        {challengeData && (
          <RunningChallenge
            creator_username={challengeData.creator_username}
            opponent_username={challengeData.opponent_username}
            creator_avatar = {challengeData.creator_avatar}
            opponent_avatar = {challengeData.opponent_avatar}
            fee={challengeData.fee}
            prize={challengeData.prize}
          />
        )}
  
        <Section>
          <SectionTitle>Note</SectionTitle>
          <div>
            Please enter room code created on LUDO KING App Only. (Third party apps room code not supported)
          </div>
        </Section>
  
        {challengeData && (
        <Section>
          
          {userId == challengeData.creator_id ? (
            <>
              <SectionTitle>Set Room Code</SectionTitle>
              <RoomCodeInput
                type="text"
                value={roomCode || ''}
                onChange={(e) => setRoomCode(e.target.value)}
                disabled={isRoomCodeSet}
              />
              <SetRoomCodeButton onClick={handleSetRoomCode} disabled={isRoomCodeSet || !roomCode}>
                SET ROOM CODE
              </SetRoomCodeButton>
            </>
          ) : (
            <> <SectionTitle>Room Code</SectionTitle>
              {roomCode ? (
                <RoomCodeContainer onClick={handleCopyRoomCode}>{roomCode}</RoomCodeContainer>
              ) : (
                <RoomCodeContainer  > <WaitingRoomCodeContainerText blinking>Waiting For Room Code </WaitingRoomCodeContainerText> </RoomCodeContainer>
              )}
            </>
          )}
          <Notification show={showNotification}>
           Room Code Copied
          </Notification>
        </Section>
      )}
  
        <Section>
          <SectionTitle>Game Rules</SectionTitle>
          <RulesList>
            <RuleItem>Record every game while playing.</RuleItem>
            <RuleItem>Ensure Upload the Winning Screenshot with room code </RuleItem>
            <RuleItem>For cancellation of game, video proof is necessary.</RuleItem>
            <RuleItem>₹25 Penalty will be charged for updating wrong result.</RuleItem>
            <RuleItem>₹25 Penalty will be charged for not updating result.</RuleItem>
          </RulesList>
        </Section>
  
        <MatchStatusSection>
            <SectionTitle>Match Status</SectionTitle>
            <div>After completion of your game, select the status of the game and post your screenshot below.</div>
            <MatchStatusOptions>
                <MatchStatusButton>
                    <MatchStatusInput
                        type="radio"
                        name="matchStatus"
                        value="win"
                        checked={matchStatus === 'win'}
                        onChange={(e) => setMatchStatus(e.target.value)}
                        disabled={isMatchStatusOptionsDisabled}
                    />
                    WIN
                </MatchStatusButton>
                <MatchStatusButton>
                    <MatchStatusInput
                        type="radio"
                        name="matchStatus"
                        value="lose"
                        checked={matchStatus === 'lose'}
                        onChange={(e) => setMatchStatus(e.target.value)}
                        disabled={isMatchStatusOptionsDisabled}
                    />
                    LOSE
                </MatchStatusButton>
                <MatchStatusButton>
                    <MatchStatusInput
                        type="radio"
                        name="matchStatus"
                        value="cancel"
                        checked={matchStatus === 'cancel'}
                        onChange={(e) => setMatchStatus(e.target.value)}
                        disabled={isMatchStatusOptionsDisabled}
                    />
                    CANCEL
                </MatchStatusButton>
            </MatchStatusOptions>
            {matchStatus === 'win' && (
                <ScreenshotUploadInput
                    type="file"
                    accept="image/*"
                    name="screenshot"
                    onChange={handleFileChange}
                />
            )}
            {matchStatus === 'cancel' && (
                <>
                    <CancelReasonInput
                        value={cancelReason}
                        onChange={(e) => setCancelReason(e.target.value)}
                        placeholder="Enter the reason for cancellation"
                        disabled={isMatchStatusOptionsDisabled}
                    />
                </>
            )}
            <PostResultButton  onClick={debouncedHandlePostResult} disabled={isPostResultDisabled}>POST RESULT</PostResultButton>
        </MatchStatusSection>

        <Dialog open={openDialog} onClose={() => setOpenDialog(false)}>
          <DialogTitle>Error</DialogTitle>
          <DialogContent>{errorMessage}</DialogContent>
          <DialogActions>
              <Button onClick={() => setOpenDialog(false)}>Close</Button>
          </DialogActions>
        </Dialog>

        <NotificationDialog
        open={openNotification}
        onClose={() => setOpenNotification(false)}
        aria-labelledby="notification-dialog-title"
        aria-describedby="notification-dialog-description"
       >
         <NotificationDialogTitle id="notification-dialog-title">Important Rules</NotificationDialogTitle>
        <DialogContent>
          <NotificationDialogContentText id="notification-dialog-description">
          <p>1. हर खेल का स्क्रीन वीडियो रिकॉर्ड करें ताकि बाद में आवश्यकता होने पर प्रमाण के रूप में उपयोग किया जा सके।</p>
          <p>2. यदि आप जीतते या हारते हैं, तो परिणाम को सही ढंग से अपडेट करें, अन्यथा परिणाम को अपडेट न करने पर ₹25 रुपये का जुर्माना लगाया जाएगा।</p>
          </NotificationDialogContentText>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setOpenNotification(false)} autoFocus>
            OK
          </Button>
        </DialogActions>
      </NotificationDialog>

      </Container>
    );
  };
  
  StartChallenge.getLayout = (page) => <DashboardLayout>{page}</DashboardLayout>;
  
  export default StartChallenge;