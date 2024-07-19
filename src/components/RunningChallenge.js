import React from 'react';
import styled from 'styled-components';
import Grid from '@mui/material/Grid';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
 

 


const ChallengeCardContainer = styled.div`
  display: flex;
  align-items: center;
  background-color: #f2f2f2;
  flexDirection: 'column',
  border-radius: 4px;
  box-shadow: 1px 1px 2px #ccc, 2px 2px 4px #aaa;
`;

const UserLogo = styled.img`
  width: 80%;
  height: 90%;
  box-shadow: 1px 1px 2px #ccc, 2px 2px 4px #aaa;border-color : red;
  border-radius: 50%;
`;



const Versus = styled.img`
  width: 80%;
  height: 90%;
`;

 

const Banknote = styled.img`
  width : 20px;
  height: 12px;
`;

 

const RunningChallenge = ({challenge}) => {
  return (
  <Grid item xs={12} md={6} lg={3} sx={{padding : '10px'}} >  
    <ChallengeCardContainer>
      <Box
         sx={{
            height: '80px',
            width : '100%',
            display: 'flex',
            flexDirection: 'column',
          }}
      >
        <Box
         sx={{
            height: '30%',
            width : '100%',
            display: 'flex', 
            marginBottom : '2px',
            // border : '1px solid red',
            boxShadow: 'rgba(0, 0, 0, 0.1) 0px 1px 3px 0px, rgba(0, 0, 0, 0.06) 0px 1px 2px 0px'
          }}
        >
             <Box
              sx={{
                 height: '100%',
                 width : '135%',
                 display: 'flex',
                //  border : '1px solid black'
               }}
             >  
               <Box
                 sx={{
                    width : '40%',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    // border : '1px solid blue'
                  }}
                >
                  
                   <Typography  variant="h9" 
                      sx={{
                        fontFamily: 'Metropolis, sans-serif',
                        fontSize: '0.7rem',
                        fontWeight : '900',
                        color : '#00004d',
                        marginLeft : '8%',
                      }}
                    >PLAYING FOR</Typography>
                </Box>
                <Box
                 sx={{
                    alignItems: 'center',
                    justifyContent: 'center',
                    display: 'flex',
                    // border : '1px solid black'
                  }}
                >
                  <Banknote src="/assets/avatars/money.png" alt="Banknote" />  
                  <Typography  variant="h9" 
                      sx={{
                        fontFamily: 'Metropolis, sans-serif',
                        fontSize: '0.7rem',
                        fontWeight : '900',
                        alignItems: 'start',
                        color : '#00004d',
                        marginLeft : '3%',
                      }}
                    >{challenge.fee}</Typography>
                </Box>
                
             </Box>
             
             <Box
              sx={{
                 height: '100%',
                 width : '35%',
                 display: 'flex',
                //  border : '1px solid darkgreen'
               }}
             >
               <Box
                 sx={{
                    padding: '2px',
                    marginRight : '10px',
                    display: 'flex',
                    // border : '1px solid blue'
                  }}
                >
                  
                   <Typography  variant="h9" 
                      sx={{
                        fontFamily: 'Metropolis, sans-serif',
                        fontSize: '0.7rem',
                        fontWeight : '900',
                        alignItems: 'start',
                        color : '#00004d',
                       
                      }}
                    >PRIZE</Typography>
                </Box>
                <Box
                 sx={{
                    alignItems: 'center',
                    justifyContent: 'center',
                    display: 'flex',
                    // border : '1px solid black'
                  }}
                >
                  <Banknote src="/assets/avatars/money.png" alt="Banknote" />  
                  <Typography  variant="h9" 
                      sx={{
                        fontFamily: 'Metropolis, sans-serif',
                        fontSize: '0.7rem',
                        fontWeight : '900',
                        alignItems: 'start',
                        marginRight : '5px',
                        color : '#00004d',
                      }}
                    >{challenge.prize}</Typography>
                </Box>
             </Box>
            

                  
        </Box>
       
        <Box
         sx={{
            height:'70%',
            width: '100%',
            display: 'flex',
            // border : '1px solid pink',
          }}
        >
        
            <Box
             sx={{
               width : '33%',
               display: 'flex',
               flexDirection: 'column',
               alignItems: 'center',
               justifyContent: 'center',
              //  border : '1px solid green',
             }}
            >
         
               <Box
                 sx={{
                   width: '50px',
                   height: '70%',
                   display: 'flex',
                   alignItems: 'center',
                   justifyContent: 'center',
                 }}
               >
                 <UserLogo src={challenge.creator_avatar} alt="User Logo" />
               </Box>  
                
               <Box
                 sx={{
                   width: '100%',
                   height: '30%',
                   display: 'flex',
                   alignItems: 'center',
                   justifyContent: 'center',
                  //  border : '1px solid  red',
                 }}
               >
                    <Typography  variant="h9" 
                      sx={{
                        fontFamily: 'Metropolis, sens-serif',
                        fontSize: '0.8rem',
                        fontWeight : '600',
                        marginTop : '5px',
                      }}
                    > {challenge.creator_username} </Typography>
               </Box>  
            </Box>

            <Box
             sx={{
               width : '33%', 
               display: 'flex',
               flexDirection: 'column',
               alignItems: 'center',
               justifyContent: 'center',
            //    border : '1px solid green',
             }}
            >
         
               <Box
                 sx={{
                   width: '50px',
                   height: '70%',
                   display: 'flex',
                   alignItems: 'center',
                   justifyContent: 'center',
                 }}
               >
                 <Versus src="/assets/avatars/versus.png" alt="User Logo" />
               </Box>  
                
            </Box>

            <Box
             sx={{
               width : '33%', 
               display: 'flex',
               flexDirection: 'column',
               alignItems: 'center',
               justifyContent: 'center',
              //  border : '1px solid green',
             }}
            >
         
               <Box
                 sx={{
                   width: '50px',
                   height: '70%',
                   display: 'flex',
                   alignItems: 'center',
                   justifyContent: 'center',
                 }}
               >
                 <UserLogo src={challenge.opponent_avatar} alt="User Logo" />
               </Box>  
                
               <Box
                 sx={{
                   width: '100%',
                   height: '30%',
                   display: 'flex',
                   alignItems: 'center',
                   justifyContent: 'center',
                  //  border : '1px solid green',

                 }}
               >
                    <Typography  variant="h9" 
                      sx={{
                        fontFamily: 'Metropolis, sens-serif',
                        fontSize: '0.8rem',
                        fontWeight : '600',
                        marginTop : '5px',
                      }}
                    > {challenge.opponent_username} </Typography>
               </Box>  
            </Box>


        </Box>  
      
       
      </Box>

      

    </ChallengeCardContainer>
  </Grid>    
  );
};

export default RunningChallenge;