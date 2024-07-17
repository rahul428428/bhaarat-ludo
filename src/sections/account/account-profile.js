import {
  Avatar,
  Box,
  Button,
  Card,
  CardActions,
  CardContent,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  Divider,
  Grid,
  Typography
} from '@mui/material';
import Cookies from 'js-cookie';
import { useState } from 'react';
import axios from 'axios';

const storedToken = Cookies.get('authToken');
const storedUser = Cookies.get('authUser') ? JSON.parse(Cookies.get('authUser')) : {};

const avatars = [
  'avatar-alcides-antonio.png',
  'avatar-anika-visser.png',
  'avatar-cao-yu.png',
  'avatar-carson-darrin.png',
  'avatar-chinasa-neo.png',
  'avatar-fran-perez.png',
  'avatar-iulia-albu.png',
  'avatar-marcus-finn.png',
  'avatar-miron-vitold.png',
  'avatar-nasimiyu-danai.png',
  'avatar-neha-punita.png',
  'avatar-omar-darboe.png',
  'avatar-penjani-inyene.png',
  'avatar-seo-hyeon-ji.png',
  'avatar-siegbert-gottfried.png'
];

const user = {
  avatar: storedUser.avatar || '/assets/avatars/avatar-alcides-antonio.png',
  city: 'Delhi',
  country: 'India',
  name: storedUser.username
};

export const AccountProfile = () => {
  const [open, setOpen] = useState(false);
  const [selectedAvatar, setSelectedAvatar] = useState(user.avatar);

  const handleOpen = () => {
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
  };

  const handleAvatarSelect = async (avatar) => {
    setSelectedAvatar(`/assets/avatars/${avatar}`);
    try {
      const response = await axios.post(`/api/user/update-avatar?userId=${storedUser.user_id}`, {
        avatarPath: `/assets/avatars/${avatar}`
      }, {
        headers: {
          Authorization: `${storedToken}`
        }
      });
      if (response.status === 200) {
        // Update the cookie with the new avatar
        const updatedUser = { ...storedUser, avatar: `/assets/avatars/${avatar}` };
        Cookies.set('authUser', JSON.stringify(updatedUser));
      }
    } catch (error) {
      console.error('Error updating avatar:', error);
    }
    handleClose();
  };

  return (
    <Card>
      <CardContent>
        <Box
          sx={{
            alignItems: 'center',
            display: 'flex',
            flexDirection: 'column'
          }}
        >
          <Avatar
            src={selectedAvatar}
            sx={{
              height: 80,
              mb: 2,
              width: 80
            }}
          />
          <Typography
            gutterBottom
            variant="h5"
          >
            {storedUser.username}
          </Typography>
        </Box>
      </CardContent>
      <Divider />
      <CardActions>
        <Button
          fullWidth
          variant="text"
          onClick={handleOpen}
        >
          Change Avatar
        </Button>
      </CardActions>
      <Dialog open={open} onClose={handleClose}>
        <DialogTitle>Select an Avatar</DialogTitle>
        <DialogContent>
          <Grid container spacing={2}>
            {avatars.map((avatar) => (
              <Grid item xs={4} key={avatar}>
                <Avatar
                  src={`/assets/avatars/${avatar}`}
                  sx={{
                    height: 80,
                    width: 80,
                    cursor: 'pointer'
                  }}
                  onClick={() => handleAvatarSelect(avatar)}
                />
              </Grid>
            ))}
          </Grid>
        </DialogContent>
        <DialogActions>
          <Button onClick={handleClose} color="primary">
            Cancel
          </Button>
        </DialogActions>
      </Dialog>
    </Card>
  );
};
