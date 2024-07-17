import styled from 'styled-components';
import RulesButton from './RulesButton';
import { Box,Grid,Typography } from '@mui/material';



const Trophy = styled.img`
               width: 100%;
               height: 80%;
`; 
           
const OpenBattle = () =>{
    return(
      <Grid item xs={12} md={6} lg={3} sx={{padding : '10px'}} >
        <Box
        sx={{
          height: '50px',
          display: 'flex',
          flexDirection: 'row',
           
        }}
       > 
         <Box
          sx={{
              height: '50px',
              width : '40px',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center'
            }}
         >
          <Trophy src="/assets/avatars/trophy.png" alt="Trophy Logo" />
         </Box> 
         <Box sx={{ display: 'flex', justifyContent: 'flex-start', width: '100%' }}>
          <Typography  variant="h9" 
            sx={{
              fontFamily: 'Metropolis, sans-serif',
              fontSize: '1.2rem',
              fontWeight : '800',
              alignItems: 'start',
              alignItems: 'center',
              display: 'flex',
              justifyContent: 'center',
            }}
          >OPEN BATTLES</Typography>
          </Box>
          <Box sx={{ display: 'flex', justifyContent: 'flex-start' }}>
          <RulesButton />
          </Box>
       </Box>
       
      </Grid>
    )
  }


  export default OpenBattle;