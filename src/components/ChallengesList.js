import React, { useEffect, useState } from 'react';
import styled, { keyframes } from 'styled-components';
import axios from 'axios';
import { io } from 'socket.io-client';
import ChallengeCard from './ChallengeCard'; // Assuming ChallengeCard component is already implemented
import Cookies from 'js-cookie';

// Define CSS animation for adding new challenge from the left
const slideInFromLeft = keyframes`
  from {
    transform: translateX(-100%);
    opacity: 0;
  }
  to {
    transform: translateX(0);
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
  animation: ${({ type }) => (type === 'added' ? slideInFromLeft : fadeOut)} 0.5s ease-in-out;
`;

const Container = styled.div`
  // Add any necessary styling for the container
`;

const ChallengesList = () => {
  const [challenges, setChallenges] = useState([]);
  const [activeChallengeId, setActiveChallengeId] = useState(null);
  const storedToken = Cookies.get('authToken');
  const storedUser = Cookies.get('authUser') ? JSON.parse(Cookies.get('authUser')) : {};

  useEffect(() => {
    // Fetch the active challenge from the server
    axios.get(`/api/session/getActiveChallenge?userId=${storedUser.user_id}`, {
      headers: {
        'Authorization': `${storedToken}`
      }
    })
      .then(response => {
        setActiveChallengeId(response.data.active_challenge_id);
      })
      .catch(error => {
        console.error('Error fetching active challenge:', error);
      });
  }, []);

  useEffect(() => {
    const fetchChallenges = async () => {
      try {
        const response = await axios.get('/api/challenge/all');
        const filteredChallenges = response.data.filter(challenge => challenge.creator_id !== storedUser.user_id);
        setChallenges(filteredChallenges);
      } catch (error) {
        console.error('Error fetching challenges:', error);
      }
    };

    fetchChallenges();

    const socket = io(); // Ensure you are connecting correctly

    socket.on('newChallenge', (newChallenge) => {
      console.log('Received newChallenge event:', newChallenge);
      if(newChallenge.creator_id != storedUser.user_id)
        setChallenges(prevChallenges => [...prevChallenges, newChallenge]);
    });

    socket.on('deleteChallenge', ({ challenge_id }) => {
      console.log('Received deleteChallenge event for challengeId:', challenge_id);
      setChallenges(prevChallenges => {
        return prevChallenges.filter(challenge => challenge.challenge_id !== challenge_id);
      });
    });

    return () => {
      socket.off('newChallenge');
      socket.off('deleteChallenge');
      socket.disconnect();
    };
  }, []);

  return (
    <Container>
      {challenges.map((challenge) => (
        <AnimatedChallengeCard key={challenge.challenge_id} type="added">
          <ChallengeCard 
            challenge={challenge}
            activeChallengeId={activeChallengeId}
            setActiveChallengeId={setActiveChallengeId}
          />
        </AnimatedChallengeCard>
      ))}
    </Container>
  );
};

export default ChallengesList;
