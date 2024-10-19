// pages/disputed-games.js
import Head from 'next/head';
import Script from 'next/script';
import React, { useEffect, useState } from 'react';
import axios from 'axios';
import styled from 'styled-components'; 
import {
  Card,
  CardContent,
  Typography,
  CardMedia,
  Grid,
  Container,
  Box,
  Button,
  Collapse,
  Dialog,
  DialogContent,
  DialogTitle,
  IconButton,
  Pagination,
  Select,
  MenuItem,
  FormControl,
  InputLabel,
  Snackbar
} from '@mui/material';
import { Layout as DashboardLayout } from 'src/layouts/dashboard/layout';
import { ExpandMore, Close  } from '@mui/icons-material';
import Cookies from 'js-cookie';
import _ from "lodash";



const statusImages = {
  win: '/assets/icons/win.png',
  cancel: '/assets/icons/cancelled.png',
};

const DateTextContainer = styled.div`
  display: flex;
  flex-direction: column;
  
  font-size: 0.9rem;
  font-weight: 700;
  color: #00004d;
`;

const Page = () => {

  const storedToken = Cookies.get('authToken');
  const storedUser = Cookies.get('authUser') ? JSON.parse(Cookies.get('authUser')) : {};

  const [disputedGames, setDisputedGames] = useState([]);
  const [expanded, setExpanded] = useState({});
  const [openDialog, setOpenDialog] = useState(false);
  const [selectedImage, setSelectedImage] = useState('');
  const [selectedUsername, setSelectedUsername] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedWinner, setSelectedWinner] = useState({});

  const itemsPerPage = 6;
  
  // Get current page data
  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentItems = disputedGames.slice(indexOfFirstItem, indexOfLastItem);

  const [snackbarMessage, setSnackbarMessage] = useState('');
  const [openSnackbar, setOpenSnackbar] = useState(false);

  const handleSnackbarClose = () => {
    setOpenSnackbar(false);
  };

  
  useEffect(() => {
    const fetchDisputedGames = async () => {
     
      try {
        const response = await axios.get(`/api/gamesession/getDisputedGames?userId=${storedUser.user_id}`, {
          headers: {
            'Authorization': `${storedToken}`
          }
        });
        setDisputedGames(response.data);
      } catch (error) {
        console.error('Error fetching  disputed games: ', error);
      }

    };

    fetchDisputedGames();
  }, []);

  const handleExpandClick = (session_id) => {
    setExpanded((prev) => ({ ...prev, [session_id]: !prev[session_id] }));
  };

  const handleImageClick = (imagePath, username) => {
    setSelectedImage(imagePath);
    setSelectedUsername(username);
    setOpenDialog(true);
  };

  const handleCloseDialog = () => {
    setOpenDialog(false);
    setSelectedImage('');
    setSelectedUsername('');
  };
  const renderStatusImage = (status) => {
    if (statusImages[status]) {
      return (
        <img
          src={statusImages[status]}
          alt={status}
          style={{ width: '20px', height: '20px', marginLeft: '5px' }}
        />
      );
    }
    return null;
  };

  const handleChangePage = (event, value) => {
    setCurrentPage(value);
  };

  const handleSelectWinner = (session_id, value) => {
    setSelectedWinner((prev) => ({ ...prev, [session_id]: value }));
  };

  const handleResolve = async (game) => {
    // const winnerId = selectedWinner[game.session_id] === game.creator_mobile ? game.creator_id : game.opponent_id;
    const winnerId = selectedWinner[game.session_id] === game.creator_mobile 
                     ? game.creator_id 
                     : selectedWinner[game.session_id] === game.opponent_mobile 
                     ? game.opponent_id 
                     : null;


    try {
      await axios.post(`/api/gamesession/updateDisputedGame?userId=${storedUser.user_id}`, 
      { winnerId,  sessionId: game.session_id },
      {
        headers: {
          'Authorization': `${storedToken}`
        }
      } 
    );
     // Reload the page to reflect changes
     window.location.reload();
      // Optionally, update the local state to reflect the changes
      setDisputedGames((prev) =>
        prev.map((g) => (g.session_id === game.session_id ? { ...g, session_status: 'completed' } : g))
      );
    } catch (error) {
      setSnackbarMessage(error.response.data.message);
      setOpenSnackbar(true);
      console.error('Error resolving dispute:', error);
    }
  };


  const handleCancel = async (session_id) => {
    try {
      await axios.post(`/api/gamesession/cancelDisputedGame?userId=${storedUser.user_id}`, 
      {sessionId : session_id},
      {
        headers: {
          'Authorization': `${storedToken}`
        }
      });
      // Reload the page or update the local state after canceling the game
      window.location.reload();
    } catch (error) {
      console.error('Error canceling game:', error);
    }
  };

  // Debounced functions
  const debouncedHandleResolve = _.debounce(handleResolve, 400);
  const debouncedHandleCancel = _.debounce(handleCancel, 400);

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    const day = date.getDate();
    const month = date.toLocaleString('default', { month: 'short' });
    const time = date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' , second : '2-digit' });
    return (
      <DateTextContainer>
        <span>{time}</span>
      </DateTextContainer>
    );
  };


  return (
    <Container >
      <Head>
        <title>Disputed Games</title>
        <meta name="viewport" content="initial-scale=1, width=device-width" />
        <meta name="description" content="Play Ludo on Bhaarat Ludo and win real cash prizes. Join now and enjoy the game! Explore both Bhaarat Ludo and Bharat Ludo for exciting gameplay." />
        <meta property="og:title" content="Bhaarat Ludo - Win Real Cash" />
        <meta property="og:description" content="Play Ludo on Bhaarat Ludo and win real cash prizes. Join now and enjoy the game! Explore both Bhaarat Ludo and Bharat Ludo for exciting gameplay." />
        <meta property="og:image" content="https://bhaaratludov2.blr1.cdn.digitaloceanspaces.com/backgroundsite.PNG.digitaloceanspaces.com/sitebackground.JPG" />
        <meta property="og:url" content="https://bhaaratludo.com/" />
        <link rel="canonical" href="https://bhaaratludo.com/" />
      </Head>
      <Script async src="https://www.googletagmanager.com/gtag/js?id=G-L966B58DGW"></Script>
      <Script
        id="google-analytics"
        dangerouslySetInnerHTML={{
          __html: `
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'G-L966B58DGW');
          `,
        }}
      />
      <Box display="flex" justifyContent="center" marginTop={1}>
      <Typography variant="h5" component="h1" gutterBottom>
        Disputed Games
      </Typography>
      </Box>
      <Box display="flex" justifyContent="center" mt={1} marginBottom="2%">
        <Pagination
          count={Math.ceil(disputedGames.length / itemsPerPage)}
          page={currentPage}
          onChange={handleChangePage}
          color="primary"
        />
      </Box>
      <Grid container spacing={3}>
        {currentItems.map((game) => (
          <Grid item xs={12} sm={6} md={4} key={game.session_id}>
            <Card sx={{backgroundColor:'#FCDC94'}}>
              <Box
                sx={{
                  backgroundColor: '#402E7A', // Customize background color
                  color: '#fff', // Customize text color
                  padding: '8px',
                  textAlign: 'center',
                }}
              >
                <Typography variant="h6" component="div">
                  {game.creator_username} vs {game.opponent_username}
                </Typography>
              </Box>
              <CardContent>
                <Box display="flex" alignItems="center" justifyContent="space-between" width="100%">
                  <Typography variant="body2" color="text.secondary">
                    <strong>{game.creator_username}  : </strong> {game.creator_mobile}
                  </Typography>
                  {renderStatusImage(game.creator_status)}
                  <Typography variant="body1" color="text.secondary">
                    <strong> {formatDate(game.creatorTime)} </strong> 
                  </Typography>
                </Box>
                <Box display="flex" alignItems="center" justifyContent="space-between" width="100%">
                  <Typography variant="body2" color="text.secondary">
                    <strong>{game.opponent_username}  :</strong> {game.opponent_mobile}
                  </Typography>
                  {renderStatusImage(game.opponent_status)}
                  <Typography variant="body1" color="text.secondary">
                    <strong> {formatDate(game.opponentTime)} </strong> 
                  </Typography>
                </Box>
                <Typography variant="body2" color="text.secondary">
                  <strong>Fee:</strong> {game.fee}
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  <strong>Prize:</strong> {game.prize}
                </Typography>
                <Box display="flex" alignItems="center" justifyContent="space-between" width="100%">
                <Typography variant="body2" color="text.secondary">
                  <strong>Room Code:</strong> {game.room_code}
                </Typography>
                <Typography variant="body1" color="text.secondary">
                    <strong> {formatDate(game.created_at)} </strong> 
                </Typography>
                </Box>
                {game.creator_cancel_reason && (
                  <Typography variant="body2" color="text.secondary">
                    <strong>Creator Cancel Reason:</strong> {game.creator_cancel_reason}
                  </Typography>
                )}
                {game.opponent_cancel_reason && (
                  <Typography variant="body2" color="text.secondary">
                    <strong>Opponent Cancel Reason:</strong> {game.opponent_cancel_reason}
                  </Typography>
                )}
                <Box mt={2} sx={{marginBottom : "5%"}}>
                  <Button
                    variant="contained"
                    endIcon={<ExpandMore />}
                    onClick={() => handleExpandClick(game.session_id)}
                  >
                    View Proof
                  </Button>
                  <Collapse in={expanded[game.session_id]} timeout="auto" unmountOnExit>
                    <Box
                      mt={2}
                      sx={{
                        display: 'flex',
                      }}
                    >
                      <Box sx={{marginRight : '5%'}}>
                      {game.creator_screenshot_path &&
                        game.creator_screenshot_path !== 'null' && (
                          <CardMedia
                            component="img"
                            height="140"
                            image={game.creator_screenshot_path}
                            alt="Creator Screenshot"
                            style={{ marginBottom: '10px', cursor: 'pointer' }}
                            onClick={() => handleImageClick(game.creator_screenshot_path, game.creator_username)}
                          />
                        )}
                      </Box>
                      <Box >  
                      {game.opponent_screenshot_path &&
                        game.opponent_screenshot_path !== 'null' && (
                          <CardMedia
                            component="img"
                            height="140"
                            image={game.opponent_screenshot_path}
                            alt="Opponent Screenshot"
                            style={{ cursor: 'pointer' }}
                            onClick={() => handleImageClick(game.opponent_screenshot_path, game.opponent_username)}
                          />
                        )}
                      </Box>  
                    </Box>
                  </Collapse>
                </Box>
                <Box display="flex" alignItems="center" mt={1}>
                  
                  <FormControl sx={{ 
                          width : "68%", 
                          
                          borderRadius: '4px',
                          '& .MuiOutlinedInput-root': {
                            '& fieldset': {
                              borderColor: 'red', // Default border color
                            },
                            '&:hover fieldset': {
                              borderColor: 'red', // Border color on hover
                            },
                            '&.Mui-focused fieldset': {
                              borderColor: 'red', // Border color when focused
                            },
                          },
                        }}    size="small">
                    <InputLabel >Winner</InputLabel>
                    <Select
                      value={selectedWinner[game.session_id] || ''}
                      onChange={(e) => handleSelectWinner(game.session_id, e.target.value)}
                      label="Winner"
                    >
                      <MenuItem value={game.creator_mobile}>{game.creator_mobile}</MenuItem>
                      <MenuItem value={game.opponent_mobile}>{game.opponent_mobile}</MenuItem>
                    </Select>
                  </FormControl>
                  <Button
                    variant="contained"
                    color="primary"
                    onClick={() => debouncedHandleResolve(game)}
                    sx={{ ml: 2 }}
                  >
                    Resolve
                  </Button>
                </Box>

                {(game.creator_status === 'cancel' || game.opponent_status === 'cancel') && (
                 <Box display="flex" justifyContent="center" mt={1}>
                   <Button
                     variant="contained"
                     color="error"
                     onClick={() => debouncedHandleCancel(game.session_id)}
                     sx={{ width: '100%' }}
                   >
                     Cancel
                   </Button>
                 </Box>
                )}
              
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>
      
      <Dialog open={openDialog} onClose={handleCloseDialog} maxWidth="md" fullWidth>
        <DialogTitle>
          <IconButton
            edge="end"
            color="inherit"
            onClick={handleCloseDialog}
            aria-label="close"
          >
            <Close />
          </IconButton>
        </DialogTitle>
        <DialogContent
          sx={{
            position: 'relative',
            textAlign: 'center',
          }}
        >
          <Typography
            variant="h4"
            component="div"     
          >
            {selectedUsername}
          </Typography>
          <img src={selectedImage} alt="Full Screen" style={{ width: '100%' }} />
        </DialogContent>
      </Dialog>

      <Snackbar
        open={openSnackbar}
        autoHideDuration={2000}
        onClose={handleSnackbarClose}
        message={snackbarMessage}
        anchorOrigin={{ vertical: 'top', horizontal: 'center' }}
        style={{ marginTop: '485px' }} 
      />
    </Container>
  );
};

Page.getLayout = (page) => (
  <DashboardLayout>
    {page}
  </DashboardLayout>
);

export default Page;