import { useCallback, useState , useEffect } from 'react';
import Cookies from 'js-cookie';
import axios from 'axios';
import {
  Box,
  Button,
  Card,
  CardActions,
  CardContent,
  CardHeader,
  Divider,
  TextField,
  Typography,
  Unstable_Grid2 as Grid
} from '@mui/material';
import Image from 'next/image';
import cashIcon from '/public/assets/avatars/money.png'; 
import battleIcon from '/public/assets/icons/swords.png'; 
import cashWonIcon from '/public/assets/icons/won.png'; 
import penaltyIcon from '/public/assets/icons/penalty.png';
import { red } from '@mui/material/colors';

const states = [
  {
    value: 'Rajasthan',
    label: 'Rajasthan'
  },
  {
    value: 'Delhi',
    label: 'Delhi'
  },
  {
    value: 'Haryana',
    label: 'Haryana'
  },
  {
    value: 'Gujarat',
    label: 'Gujarat'
  }
];

export const AccountProfileDetails = () => {

  const storedToken = Cookies.get('authToken');
  const storedUser = Cookies.get('authUser') ? JSON.parse(Cookies.get('authUser')) : {};
  const[totalGames,setTotalGames] = useState(0);
  const[cashWon,setCashWon] = useState(0);

  useEffect(() => {

    //fetching Total games Played of user
    const fetchTotalGamesPlayed = async () => {
      try {
        const response = await axios.get(`/api/user/totalGamesCompleted?userId=${storedUser.user_id}`, {
          headers: {
            'Authorization': `${storedToken}`
          }
        });
        setTotalGames(response.data.totalGamesPlayed);
        setCashWon(response.data.totalPrize);
      } catch (error) {
        console.error('Error fetching balance:', error);
      }
    };

    fetchTotalGamesPlayed();
 
  }, []);

  const [values, setValues] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: storedUser.phone_number,
    state: 'Rajasthan',
    country: 'India'
  });

  const handleChange = useCallback(
    (event) => {
      setValues((prevState) => ({
        ...prevState,
        [event.target.name]: event.target.value
      }));
    },
    []
  );

  const handleSubmit = useCallback(
    (event) => {
      event.preventDefault();
    },
    []
  );

  return (
    <form
      autoComplete="off"
      noValidate
      onSubmit={handleSubmit}
    >
      <Card>
        <CardHeader
           
          title="Profile"
        />
        <CardContent sx={{ pt: 0 }}>
          <Box sx={{ m: -1.5 }}>
            <Grid
              container
              spacing={3}
            >
              <Grid
                xs={12}
                md={6}
              >
                <TextField
                  fullWidth
                  disabled 
                  label="Full name"
                  name="firstName"
                  onChange={handleChange}
                  value={storedUser.name}
                />
              </Grid>
              
              
              <Grid
                xs={12}
                md={6}
              >
                <TextField
                  fullWidth
                  label="Phone Number"
                  name="phone"
                  disabled
                  onChange={handleChange}
                  type="number"
                  value={values.phone}
                />
              </Grid>
              <Grid
                xs={12}
                md={6}
              >
                <TextField
                  fullWidth
                  label="Country"
                  name="country"
                  disabled
                  onChange={handleChange}
                  value={values.country}
                />
              </Grid>
              
            </Grid>
          </Box>
        </CardContent>
        <Divider />

        <CardContent sx={{ pt: 2 }}>
          <Grid container spacing={3} alignItems="center">
            <Grid item xs={6} container direction="column" alignItems="center">
              <Box display="flex" alignItems="center">
                <Image src={cashWonIcon} alt="Cash Won" width={54} height={54} />
                <Typography fontWeight={800}  sx={{ ml: 1 , color : 'grey' }}>Cash Won</Typography>
              </Box>
              <Box display="flex" alignItems="center" mt={1}>
                <Image src={cashIcon} alt="Cash" width={25} height={14} />
                <Typography fontWeight={800} sx={{ ml: 1 }}>₹{cashWon}</Typography>
              </Box>
            </Grid>
            <Grid item xs={6} container direction="column" alignItems="center">
              <Box display="flex" alignItems="center">
                <Image src={battleIcon} alt="Battle Played" width={45} height={45} />
                <Typography fontWeight={800}  sx={{ ml: 1 ,color : 'grey' }}>Battle Played</Typography>
              </Box>
              <Box display="flex" alignItems="center" mt={1} sx={{marginTop : "8%"}}>
                <Typography fontWeight={800} sx={{ ml: 1 }}>{totalGames}</Typography>
              </Box>
            </Grid>
          </Grid>
        </CardContent>
        
      </Card>
    </form>
  );
};
 