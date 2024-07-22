import React, { useEffect, useState } from 'react';
import styled from 'styled-components';
import { keyframes } from 'styled-components';
import axios from 'axios';
import { io } from 'socket.io-client';
import RunningChallenge from './RunningChallenge';
import Cookies from 'js-cookie';


// Define CSS animation for adding new challenge
const fadeIn = keyframes`
  from {
    opacity: 0;
  }
  to {
    opacity: 1;
  }
`;

// Define CSS animation for deleting challenge
const fadeOut = keyframes`
  from {
    opacity: 1;
  }
  to {
    opacity: 0;
  }
`;

// Styled component for animated challenge card
const AnimatedChallengeCard = styled.div`
  animation: ${({ type }) => (type === 'added' ? fadeIn : fadeOut)} 0.5s ease-in-out;
`;

const Container = styled.div`
   
`;

const RunningChallengesList = () => {

  const [challenges, setChallenges] = useState([]);
 
  

  useEffect(() => {
    const fetchRunningGameSessions = async () => {
      try {
        const response = await axios.get('/api/gamesession/allRunning/');
        setChallenges(response.data);
      } catch (error) {
        console.error('Error fetching Running Gamessesions:', error);
      }
    };

    fetchRunningGameSessions();

    const socket = io(); // Ensure you are connecting correctly
    
    // bug in this code dont do no use this commented code
    // socket.on('newRunningGameSesions', (newRunningChallenge) => {
    //   console.log('Received newRunningChallenge event:', newRunningChallenge);
      
    //   setChallenges(prevChallenges => {
    //     // Filter out the challenge if it already exists based on challenge_id
    //     const updatedChallenges = prevChallenges.filter(
    //       challenge => challenge.challenge_id !== newRunningChallenge.challenge_id
    //     );

    //     // Add the new challenge
    //     updatedChallenges.push(newRunningChallenge);

    //     // Ensure the list does not exceed 15 challenges
    //     if (updatedChallenges.length > 10) {
    //       updatedChallenges.shift(); // Remove the oldest challenge
    //     }

    //     return updatedChallenges;
    //   });
    // });
    socket.on('newRunningGameSesions', (newRunningChallenge) => {
      console.log('Received newRunningChallenge event:', newRunningChallenge);
      
      setChallenges(prevChallenges => [...prevChallenges,newRunningChallenge ]);
    });
    


    return () => {
      socket.disconnect();
    };
  }, []);

  return (
    <Container>
      {challenges.map((challenge) => (
       <AnimatedChallengeCard key={challenge.challenge_id} type="added">
         <RunningChallenge 
           challenge={challenge}
         />
       </AnimatedChallengeCard>
      ))}
    </Container>
  );
};

export default RunningChallengesList;