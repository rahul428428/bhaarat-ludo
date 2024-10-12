import React, { useState, useEffect, useRef ,useCallback } from 'react';
import styled from 'styled-components';
import axios from 'axios';
import Dialog from '@mui/material/Dialog';
import DialogTitle from '@mui/material/DialogTitle';
import DialogContent from '@mui/material/DialogContent';
import DialogActions from '@mui/material/DialogActions';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import { useRouter } from 'next/router';
import Alert from '@mui/material/Alert';
import io from 'socket.io-client';
import MyChallenge from './MyChallenge';
import Cookies from 'js-cookie';
import debounce from 'lodash/debounce';

const Container = styled.div`
   
`;

const InputContainerParent = styled.div`
display : flex;
// border: 1px solid red; /* Red border */
align-item : center;
justify-content : center;
margin-bottom : 5px;
`;

const Heading = styled.h1`
  text-align: center;
  margin-bottom: 20px;
`;

const InputContainer = styled.div`
display : flex;
align-item : center;
justify-content : center;    
`;

const Input = styled.input`
  padding: 10px;
  border: 1px solid #ccc;
  border-radius: 4px;
  margin-right: 10px;
  outline: none;

  &:focus {
    box-shadow: 0 0 5px lightblue;
    border-color: lightblue;
  }
`;

const SetButton = styled.button`
  background-color: #5151b8;
  color: white;
  padding: 10px 20px;
  border: none;
  border-radius: 5px;
  cursor: pointer;
  font-weight : 800;

  &:hover {
    background-color: green;
  }
`;
  
const CreateBattle = () => {
  const [amount, setAmount] = useState('');
  const [dialogOpen, setDialogOpen] = useState(false);
  const [dialogMessage, setDialogMessage] = useState('');
  const [myChallenge, setMyChallenge] = useState(null); // State to store the created challenge
  const myChallengeRef = useRef(myChallenge); // Ref to keep track of the latest myChallenge state
  const router = useRouter();
  const storedToken = Cookies.get('authToken');
  const storedUser = Cookies.get('authUser') ? JSON.parse(Cookies.get('authUser')) : {};
  const [walletBalance,setWalletBalance] = useState(0);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
   
    //fetching Total balance of user
    const fetchBalance = async () => {
      try {
        const response = await axios.get(`/api/user/totalbalance?userId=${storedUser.user_id}`, {
          headers: {
            'Authorization': `${storedToken}`
          }
        });
        setWalletBalance(response.data.totalbal);
      } catch (error) {
        if(  (error.response.status == 401) ){
          router.push('/auth/login');
        } 
        console.error('Error fetching balance:', error);
      }
    };

    fetchBalance();
   
    // fetching mychallenge state from userssion api
    axios.get(`/api/session/getMyChallenge?userId=${storedUser.user_id}`, {
      headers: {
        'Authorization': `${storedToken}`
      }
    })
    .then((response) => {
      const challenge  = response.data.mychallenge;
      if (challenge) {
        setMyChallenge(challenge);
        myChallengeRef.current = challenge; // Update ref
      }
    })
    .catch(error => {
      console.error('Error fetching mychallenge state:', error);
    });
 
    const socket = io(); // Ensure you are connecting correctly

    // Listen for deleteChallenge event
    socket.on('deleteChallenge', ({ creator_id }) => {
      console.log('Received deleteChallenge event for creator_id:', creator_id);
      console.log('Current challenge:', myChallengeRef.current);
      if (myChallengeRef.current && creator_id == myChallengeRef.current.creator_id) {
        // Remove challenge from state and storage
        setMyChallenge(null);
        myChallengeRef.current = null; // Update ref

             // clearing the mychallenge to usersession 
        axios.post(`/api/session/clearMyChallenge?userId=${storedUser.user_id}`,
          {  },
          {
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
       });

      }
    });

    // Cleanup function to remove event listener
    return () => {
      socket.disconnect();
    };
  }, []); // Empty dependency array to run only once on mount

  // Use another useEffect to sync ref with state
  useEffect(() => {
    myChallengeRef.current = myChallenge;
  }, [myChallenge]);

  const handleInputChange = (event) => {
    setAmount(event.target.value);
  };

  const handleSetClick = async () => {

    if (isLoading) return;

    const entryFee = parseFloat(amount);

    if (isNaN(entryFee) || entryFee <= 0) {
      setDialogMessage('Please enter a valid amount.');
      setDialogOpen(true);
      return;
    }

    if (entryFee < 50 || entryFee > 10000) {
      setDialogMessage('Game Amount should be Greater than 50 and less than 15000');
      setDialogOpen(true);
      return;
    }

    if (entryFee % 50 !== 0) {
      setDialogMessage('Invalid Game Amount. Only multiple of 50 Allowed');
      setDialogOpen(true);
      return;
    }
   
    if ( walletBalance  < entryFee   ) {
      setDialogMessage('Not Sufficient Balance');
      setDialogOpen(true);
      return;
    }

    setIsLoading(true);

    const prizeMoney = (2 * entryFee) - (2 * 0.05 * entryFee);
  
    try {
    await axios.post('/api/challenge/create', {
      phone_number: `${storedUser.phone_number}` , // Replace with actual phone number if needed
      creator_id: `${storedUser.user_id}` ,
      creator_username: `${storedUser.username}` ,
      entry_fee: entryFee,
      prize_money: prizeMoney,
    }, {
      headers: {
        'Authorization': `${storedToken}`
      }
    })
    .then(async (response) =>  {
      console.log('Challenge created:', response.data);
      const mychallenge = response.data;
      mychallenge.phone_number = storedUser.phone_number;
      // Update state and save to storage
      setMyChallenge(mychallenge);
      myChallengeRef.current = mychallenge; // Update ref
      
      //wrote in backend
      // setting the mychallenge to usersession 
    //  await axios.post(`/api/session/setMyChallenge?userId=${storedUser.user_id}`, {
    //     challenge : mychallenge
    //   },{
    //     headers: {
    //       'Authorization': `${storedToken}`
    //     }
    //   })
    //   .then((response) => {
    //     console.log(response.data);
    //   })
    //   .catch(error => {
    //     console.error('Error setting mychallenge state:', error);
    //   });

    })
    .catch(error => {
      if(  (error.response.status == 401) ){
        router.push('/auth/login');
      }   
      setDialogMessage(error.response.data.message);
      setDialogOpen(true);
    });
    } catch (error) {
     if (error.response && error.response.status === 401) {
       router.push('/auth/login');
     } else {
       setDialogMessage(error.response ? error.response.data.message : 'An error occurred');
       setDialogOpen(true);
     }
    } finally {
     setIsLoading(false);
    }
  };

   // Wrap the handleSetClick function with debounce
   const debouncedHandleSetClick = useCallback(debounce(handleSetClick, 200), [amount, walletBalance]);


  const handleCloseDialog = () => {
    setDialogOpen(false);
  };
 
  const handleDeleteChallenge = () => {
    setMyChallenge(null);
    myChallengeRef.current = null; // Update ref

     // clearing the mychallenge to usersession 
     axios.post(`/api/session/clearMyChallenge?userId=${storedUser.user_id}`,
      {},
      {
      headers: {
        'Authorization': `${storedToken}`
      }
    })
    .then((response) => {
     console.log(response.data);
    })
    .catch(error => {
      if(  (error.response.status == 401) ){
        router.push('/auth/login');
      } 
      console.error('Error clearing mychallenge state:', error);
      setDialogMessage(error.response.data.message);
      setDialogOpen(true);
    }).finally(() => {
      setIsLoading(false);
    });
  };

  return (
    <Container>
      <Heading>Create A Battle!</Heading>
      <InputContainerParent>
         
        <InputContainer>
          <Input
            type="number"
            placeholder="Amount"
            value={amount}
            onChange={handleInputChange}
          />
          <SetButton onClick={debouncedHandleSetClick} disabled={isLoading}>SET</SetButton>
        </InputContainer>
      </InputContainerParent>  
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

      {/* Render MyChallenge component if a challenge exists */}
       
      {myChallenge && (
        <MyChallenge
          entry_fee={myChallenge.entry_fee}
          creator_username={myChallenge.creator_username}
          prize_money={myChallenge.prize_money}
          creator_id={myChallenge.creator_id}
          challenge_id={myChallenge.challenge_id}
          onDelete={handleDeleteChallenge}
          phone_number = {storedUser.phone_number}
        />
      )}
      
    </Container>
    
  );
};

export default CreateBattle;
