import React, { useState, useEffect } from 'react';
import axios from 'axios';
import Cookies from 'js-cookie';
import { Container, Typography, Box , CircularProgress } from '@mui/material';
import { Layout as DashboardLayout } from 'src/layouts/dashboard/layout';
import GamesList from 'src/components/GamesList';
import Image from 'next/image'; 

const Page = () => {

  const storedToken = Cookies.get('authToken');
  const storedUser = Cookies.get('authUser') ? JSON.parse(Cookies.get('authUser')) : {};
  const [games, setGames] = useState([]);
  const [page, setPage] = useState(1);
  const [isLoading, setIsLoading] = useState(true); // Loading state
  const [totalPages, setTotalPages] = useState(1);

  useEffect(() => {
    const fetchGames = async () => {
      setIsLoading(true); // Set loading state to true before fetching data
      try {
        const response = await axios.get(`/api/gamesession/getAllGameSessions?userId=${storedUser.user_id}`, {
          headers: {
            'Authorization': `${storedToken}`
          }
        });
        // Assuming response.data contains the list of game sessions
        setGames(response.data);
        setTotalPages(Math.ceil(response.data.length / 10)); // Example for pagination calculation
      } catch (error) {
        console.error('Error fetching mychallenge state:', error);
      } finally {
        setIsLoading(false); // Set loading state to false after fetching data
      }
    };

    fetchGames();
  }, [page]);
  const handlePageChange = (event, value) => {
    setPage(value);
  };

  return (
    <Container>
      <Box display="flex" justifyContent="center" marginTop={2}>
        <Typography variant="h5" gutterBottom>
          Game History
        </Typography>
      </Box>
      {isLoading ? (
        <Box display="flex" justifyContent="center" marginTop={4}>
          <CircularProgress />
        </Box>
      ) : games.length === 0 ? (
        <Box display="flex" flexDirection="column" alignItems="center" marginTop={4}>
          <Image src="/assets/icons/gameHistory.png" alt="No History" width={200} height={200} />
          <Typography variant="h6" color="textSecondary" marginTop={4} marginRight={2}  >
             No Games  History Yet
          </Typography>
        </Box>
      ) : (
        <GamesList games={games} />
      )}
    </Container>
  );

};


Page.getLayout = (page) => (
  <DashboardLayout>
    {page}
  </DashboardLayout>
);

export default Page;
