// components/RulesButton.js
import React from 'react';
import Button from '@mui/material/Button';
import ShieldIcon from '@mui/icons-material/GppMaybe';
import { useRouter } from 'next/router';

const RulesButton = () => {
  const router = useRouter();

  const handleClick = () => {
    router.push('/rules');
  };

  return (
    <Button
      variant="text"
      startIcon={<ShieldIcon />}
      onClick={handleClick}
      disableRipple
      sx={{ textTransform: 'none', color: 'inherit' , marginLeft : '22%' }} // Optional: Ensure it inherits color and text is not transformed to uppercase
    >
      RULES
    </Button>
  );
};

export default RulesButton;
