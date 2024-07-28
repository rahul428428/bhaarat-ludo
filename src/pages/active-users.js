
import { useEffect, useState } from 'react';
import io from 'socket.io-client';
import { Card, CardContent, Avatar, Typography, Grid, Box, Divider } from '@mui/material';
import Cookies from 'js-cookie';
import axios from 'axios';
import { useRouter } from 'next/router';
import { Layout as DashboardLayout } from 'src/layouts/dashboard/layout';
 
const Page = () => {

  const [activeUsers, setActiveUsers] = useState([]);
  const router = useRouter();
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const storedToken = Cookies.get('authToken');
  const storedUser = Cookies.get('authUser') ? JSON.parse(Cookies.get('authUser')) : {};
  

  useEffect(() => {


    const fetchActiveUsers = async () => {
      try {
     
        const response = await axios.get(`/api/user/onlineusers?userId=${storedUser.user_id}`, {
          headers: {
            'Authorization': `${storedToken}`
          }
        });
        const filteredUsers = response.data.filter(user => user.user_id !== storedUser.user_id);
        setActiveUsers(filteredUsers);
        setLoading(false);
      } catch (error) {
        if(  (error.response.status == 401) ){
          Cookies.remove('authenticated');
          Cookies.remove('authToken');
          Cookies.remove('authUser');
          router.push('/auth/login');
        }     
        setLoading(false);
      }
    };

    fetchActiveUsers();
    const socket = io();

    socket.on('user-active', ({ user }) => {
      if (user.user_id !== storedUser.user_id) {
        setActiveUsers(prevUsers => {
          if (!prevUsers.find(u => u.user_id === user.user_id)) {
            return [...prevUsers, user];
          }
          return prevUsers;
        });
      }
    });

    // Event handler for user deactivation
    socket.on('user-inactive', ({userId}) => {
      const USERID = Number(userId);
   

      if (userId !== storedUser.user_id) {
        setActiveUsers(prevUsers => {
          const updatedUsers = prevUsers.filter(user => user.user_id !== USERID);
          return updatedUsers;
        });
      }
    });
    return () => {
      socket.disconnect();
    };
  }, []);


  if (loading) {
    return <Typography>Loading...</Typography>;
  }

  if (error) {
    return <Typography>Error loading users: {error.message}</Typography>;
  }

  return (
    <Box display="flex" justifyContent="center" alignItems="center" flexDirection="column" p={2} sx={ {width: '98%'} }>
      <Typography variant="h4" gutterBottom>
        Active Users
      </Typography>
      <Grid container spacing={3} justifyContent="center">
        {activeUsers.map(user => (
          <Grid item key={user.user_id}>
            <Card
              variant="outlined"
              sx={{
                borderRadius: 2,
                boxShadow: '0px 4px 12px rgba(0, 0, 0, 0.2), 0px 0px 20px rgba(255, 0, 0, 0.2), 0px 0px 30px rgba(0, 0, 255, 0.2)',
                position: 'relative',
                // Adjust the width as needed
                overflow: 'hidden'
              }}
            >
              <CardContent>
                <Box sx={{ position: 'relative'  }}>
                  <Box sx={{ position: 'absolute', top: 10, right: 10 }}>
                    {user.image_base64 ? (
                      <Avatar
                        alt={user.username}
                        src={`data:image/jpeg;base64,${user.image_base64}`}
                        sx={{
                          width: 80,
                          height: 80,
                          border: '4px solid #00FF00', // Green border
                        }}
                      />
                    ) : (
                      <Avatar
                        alt={user.username}
                        src={user.avatar}
                        sx={{
                          width: 80,
                          height: 80,
                          border: '4px solid #00FF00', // Green border
                        }}
                      />
                    )}
                  </Box>
                  <Box sx={{ marginRight: '100px', padding: 1, }}>
                    <Typography variant="h6" sx={{ mb: 1 }}>{user.username}</Typography>
                    {user.name && <Typography variant="subtitle1" sx={{ mb: 1 }}>{user.name}</Typography>}
                    <Typography variant="body2" sx={{ fontWeight: 'bold' }}>User ID:</Typography>
                    <Typography variant="body2" sx={{ mb: 1 }}>{user.user_id}</Typography>
                    <Typography variant="body2" sx={{ fontWeight: 'bold' }}>Phone:</Typography>
                    <Typography variant="body2" sx={{ mb: 1 }}>{user.phone_number}</Typography>
                    <Typography variant="body2" sx={{ fontWeight: 'bold' }}>Wallet Balance:</Typography>
                    <Typography variant="body2" sx={{ mb: 1 }}>{user.wallet_balance}</Typography>
                    <Typography variant="body2" sx={{ fontWeight: 'bold' }}>Withdrawal Balance:</Typography>
                    <Typography variant="body2" sx={{ mb: 1 }}>{user.withdrawal_balance}</Typography>
                    {user.address && (
                      <>
                        <Typography variant="body2" sx={{ fontWeight: 'bold' }}>Address:</Typography>
                        <Typography variant="body2">{user.address}</Typography>
                      </>
                    )}
                  </Box>
                </Box>
                <Divider />
                
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>
    </Box>
  );
}


Page.getLayout = (page) => (
  <DashboardLayout>
    {page}
  </DashboardLayout>
);

export default Page;
