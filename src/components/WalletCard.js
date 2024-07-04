// components/WalletCard.js

import React from 'react';
import { Box, Button, Typography, Paper } from '@mui/material';
import AddIcon from '@mui/icons-material/Add';
import Image from 'next/image';
import { useRouter } from 'next/router';

const WalletCard = ({ value, label, buttonText, description , IconComponent , imageSrc , buttonColor , buttonLink , bgColor ,onButtonClick    }) => {
    
    const Icon = IconComponent || AddIcon;

    const router = useRouter();

    const handleClick = () => {
      if (onButtonClick) {
        onButtonClick();
      } else {
        router.push(buttonLink);
      }
    };

    return (
        <Paper elevation={3} sx={{ padding: 2, marginTop: 2 , backgroundColor : bgColor }}>
          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <Box>
              <Box sx={{ display: 'flex', alignItems: 'center' }}>
                <Image src={imageSrc} alt="Money" width={34} height={20} />
                <Typography variant="h5" sx={{ fontWeight: 'bold', marginLeft: 1 , fontSize : '17px'}}>
                  ₹{value}
                </Typography>
              </Box>
              <Typography variant="subtitle1" sx={{ fontWeight: '800', color: 'text.secondary', marginTop: 1 }}>
                {label}
              </Typography>
            </Box>
            <Button 
              variant="contained" 
              sx={{ backgroundColor: buttonColor }}
              startIcon={<Icon />} 
              onClick={handleClick}
            >
              {buttonText}
            </Button>
          </Box>
          <Typography variant="body2" sx={{ marginTop: 8 }}>
            {description}
          </Typography>
        </Paper>
      );
};

export default WalletCard;
