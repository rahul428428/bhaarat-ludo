// pages/notifications.js

import React, { useState, useEffect } from 'react';
import Cookies from 'js-cookie';
import { Container, Typography, Box , CircularProgress } from '@mui/material';
import { Layout as DashboardLayout } from 'src/layouts/dashboard/layout';
import GamesList from 'src/components/GamesList';
import Image from 'next/image'; 

const Page  =  () => {

  const storedToken = Cookies.get('authToken');
  const storedUser = Cookies.get('authUser') ? JSON.parse(Cookies.get('authUser')) : {};
  const [games, setGames] = useState([]);
  const [page, setPage] = useState(1);
  const [isLoading, setIsLoading] = useState(false); // Loading state
  const [totalPages, setTotalPages] = useState(1);

 

  useEffect(()  => {
     
    setIsLoading(false);
     
  }, [page]);
  const handlePageChange = (event, value) => {
    setPage(value);
  };

  return (
    <Container>
      <Box display="flex" justifyContent="center" marginTop={2}>
        <Typography variant="h5" gutterBottom>
          Notifications
        </Typography>
      </Box>
      {isLoading ? (
        <Box display="flex" justifyContent="center" marginTop={4}>
          <CircularProgress />
        </Box>
      ) : games.length === 0 ? (
        <Box display="flex" flexDirection="column" alignItems="center" marginTop={4}>
          <Image src="/assets/icons/noNotification.png" alt="No History" width={200} height={200} />
          <Typography variant="h6" color="textSecondary" marginTop={4} marginRight={2}  >
             You Don't have Notifications  Yet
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
