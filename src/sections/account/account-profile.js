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
  IconButton,
  TextField,
  Typography
} from '@mui/material';
import EditIcon from '@mui/icons-material/Edit';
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
  'avatar-siegbert-gottfried.png',
 'avatar-harni-cretas.png',
  'avatar-vegas-antolo.png',
  'avatar-oska-turky.png',
  'avatar-crinte-pelize.png',
  'avatar-vigkos-fonmel.png',
  'avatar-gymos-pelpo.png',
  'avatar-wetern-recesa.png',
  'avatar-yernio-essera.png',
  'avatar-mutto-decsan.png',
  'avatar-klyto-prioza.png',
  'avatar-leklos-olohen.png',
  'avatar-zerbom-triosa.png',
];

const user = {
  avatar: storedUser.avatar || '/assets/avatars/avatar-alcides-antonio.png',
  city: 'Delhi',
  country: 'India',
  name: storedUser.username
};

export const AccountProfile = () => {
  const [open, setOpen] = useState(false);
  const [editOpen, setEditOpen] = useState(false);
  const [errorOpen, setErrorOpen] = useState(false);
  const [selectedAvatar, setSelectedAvatar] = useState(user.avatar);
  const [newUsername, setNewUsername] = useState(storedUser.username);
  const [currentUsername, setCurrentUsername] = useState(storedUser.username);

  const handleOpen = () => {
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
  };

  const handleEditOpen = () => {
    setEditOpen(true);
  };

  const handleEditClose = () => {
    setEditOpen(false);
  };

  const handleErrorOpen = () => {
    setErrorOpen(true);
  };

  const handleErrorClose = () => {
    setErrorOpen(false);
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
        Cookies.set('authUser', JSON.stringify(updatedUser),{ expires: 1, secure: true,  sameSite: 'Lax'});
      }
    } catch (error) {
      console.error('Error updating avatar:', error);
    }
    handleClose();
  };

  const handleUsernameChange = (event) => {
    const username = event.target.value;
    if (username.length <= 12) {
      setNewUsername(username);
    } else {
      handleErrorOpen();
    }
  };

  const handleUsernameSubmit = async () => {
    try {
      const response = await axios.post(`/api/user/updateUsername?userId=${storedUser.user_id}`, {
        userName: newUsername
      }, {
        headers: {
          Authorization: `${storedToken}`
        }
      });
      if (response.status === 200) {
        // Update the cookie with the new username
        const updatedUser = { ...storedUser, username: newUsername };
        Cookies.set('authUser', JSON.stringify(updatedUser),{ expires: 1,secure: true,  sameSite: 'Lax'});
        // Update the displayed username
        setCurrentUsername(newUsername);
      }
    } catch (error) {
      console.error('Error updating username:', error);
    }
    handleEditClose();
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
          <Box sx={{ display: 'flex', alignItems: 'center' }}>
            <Typography
              gutterBottom
              variant="h5"
            >
              {currentUsername}
            </Typography>
            <IconButton onClick={handleEditOpen}>
              <EditIcon />
            </IconButton>
          </Box>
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
      <Dialog open={editOpen} onClose={handleEditClose}>
        <DialogTitle>Edit Username</DialogTitle>
        <DialogContent>
          <TextField
            autoFocus
            margin="dense"
            label="Username"
            type="text"
            fullWidth
            value={newUsername}
            onChange={handleUsernameChange}
          />
        </DialogContent>
        <DialogActions>
          <Button onClick={handleEditClose} color="primary">
            Cancel
          </Button>
          <Button onClick={handleUsernameSubmit} color="primary">
            Save
          </Button>
        </DialogActions>
      </Dialog>
      <Dialog open={errorOpen} onClose={handleErrorClose}>
        <DialogTitle>Error</DialogTitle>
        <DialogContent>
          <Typography variant="body1" color="error">
            Username cannot exceed 12 characters.
          </Typography>
        </DialogContent>
        <DialogActions>
          <Button onClick={handleErrorClose} color="primary">
            Close
          </Button>
        </DialogActions>
      </Dialog>
    </Card>
  );
};
