import React, { useState, useEffect } from 'react';
import axios from 'axios';
import Cookies from 'js-cookie';
import { Container, Typography, Box } from '@mui/material';
import { Layout as DashboardLayout } from 'src/layouts/dashboard/layout';
import GamesList from 'src/components/GamesList';

const Page = () => {

  const storedToken = Cookies.get('authToken');
  const storedUser = Cookies.get('authUser') ? JSON.parse(Cookies.get('authUser')) : {};
  const [games, setGames] = useState([]);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  useEffect(() => {
    const fetchGames = async () => {
      
      axios.get(`/api/gamesession/getAllGameSessions?userId=${storedUser.user_id}`, {
        headers: {
          'Authorization': `${storedToken}`
        }
      })
      .then((response) => {
       
       // Assuming response.data contains the list of game sessions
       setGames(response.data);
       setTotalPages(Math.ceil(response.data.length / 10)); // Example for pagination calculation
      })
      .catch(error => {
        console.error('Error fetching  mychallenge state:', error);
      });
     
    };

    fetchGames();
  }, [page]);

  const handlePageChange = (event, value) => {
    setPage(value);
  };

  return (
    <Container>
      <Box display="flex" justifyContent="center" marginTop={2}>
      <Typography   variant="h5" gutterBottom>
        Game History
      </Typography>
      </Box>
      <GamesList games={games} />
    </Container>
  );

};


Page.getLayout = (page) => (
  <DashboardLayout>
    {page}
  </DashboardLayout>
);

export default Page;
