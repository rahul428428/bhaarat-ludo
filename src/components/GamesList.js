import React, { useState } from 'react';
import { List, ListItem, ListItemText, Divider, Box, Typography , Pagination  } from '@mui/material';
import Cookies from 'js-cookie';
 

const GamesList = ({ games }) => {
  
  const storedToken = Cookies.get('authToken');
  const storedUser = Cookies.get('authUser') ? JSON.parse(Cookies.get('authUser')) : {};
  const [page, setPage] = useState(1);
  const itemsPerPage = 8;

  const getResultText = (game) => {
    if (game.session_status === 'cancelled') {
      return (
        <Typography component="span">
          <b>Cancelled</b> against{' '}
          <b>{game.opponent_id === storedUser.user_id ? game.creator_username : game.opponent_username}</b>
        </Typography>
      );
    } else if (game.session_status === 'completed') {
      if (game.winner_id === storedUser.user_id) {
        return (
          <Typography component="span">
            <b>Won</b> against{' '}
            <b>{game.opponent_id === storedUser.user_id ? game.creator_username : game.opponent_username}</b>
          </Typography>
        );
      } else {
        return (
          <Typography component="span">
            <b>Lost</b> against{' '}
            <b>{game.opponent_id === storedUser.user_id ? game.creator_username : game.opponent_username}</b>
          </Typography>
        );
      }
    }
    return 'Unknown status';
  };

  const getAmount = (game) => {
    if (game.session_status === 'cancelled') {
      return null;
    } else if (game.session_status === 'completed') {
      if (game.winner_id === storedUser.user_id) {
        return (
          <span style={{ color: 'green' ,fontSize: '1rem',fontWeight : '700' }}>
            <img src="/assets/avatars/money.png" alt="Money Icon" style={{ width: 36, height: 20, marginRight: 4 }} />
            {`+${game.prize - game.fee}`}
          </span>
        );
      } else {
        return (
          <span style={{ color: 'red' , fontSize: '1rem',fontWeight : '700' }}>
            <img src="/assets/avatars/money.png" alt="Money Icon" style={{ width: 36, height: 20, marginRight: 4 }} />
            {`-${game.fee}`}
          </span>
        );
      }
    }
    return null;
  };


  const getResultIcon = (game) => {
    if (game.session_status === 'completed') {
      if (game.winner_id === storedUser.user_id) {
        return <img src="/assets/icons/win.png" alt="Win Icon" style={{ width: 50, height: 50, marginRight: 8 }} />;
      } else {
        return <img src="/assets/icons/lose.png" alt="Loss Icon" style={{ width: 50, height: 50, marginRight: 8 }} />;
      }
    }
    return <img src="/assets/icons/cancelled.png" alt="Win Icon" style={{ width: 50, height: 50, marginRight: 8 }} />;
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    const day = date.getDate();
    const month = date.toLocaleString('default', { month: 'long' });
    const time = date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    return (
      <React.Fragment>
        <span>{`${day} ${month}`}</span>
         {'  '} {'  '}
        <span>{time}</span>
      </React.Fragment>
    );
  };

  const handlePageChange = (event, value) => {
    setPage(value);
  };


  const paginatedGames = games.slice((page - 1) * itemsPerPage, page * itemsPerPage);
  
  return (
  <Box> 
    <Pagination
        count={Math.ceil(games.length / itemsPerPage)}
        page={page}
        onChange={handlePageChange}
        color="primary"
        sx={{ display: 'flex', justifyContent: 'center', mt: 2 }}
    />
    <List>
      {paginatedGames.map((game) => (
        <React.Fragment key={game.session_id}>
          <ListItem>
            <ListItemText
              primary={getResultText(game)}
              secondary={
                <React.Fragment>
                  <Typography component="span"   color="textPrimary" 
                   sx={{
                    fontFamily: 'Metropolis, sans-serif',
                    fontSize: '0.7rem',
                    fontWeight : '700',
                    color : '#00004d'
                  }}
                  >
                  {formatDate(game.created_at)}
                  </Typography>
                  <Box sx={{marginTop : '2%'}} component="span" display="block">
                    {getAmount(game)}
                  </Box>
                </React.Fragment>
              }
            />
             {getResultIcon(game)}
          </ListItem>
          <Divider   sx={{ bgcolor: 'gray', my: 0,  height: 1 }} />
        </React.Fragment>
      ))}
    </List>
  </Box>  
   );
};

export default GamesList;
