import React, { useState } from 'react';
import { Container, TextField, Button, Grid, Typography } from '@mui/material';

const AddAmount = () => {
  const [amount, setAmount] = useState(100);

  const handleAmountChange = (event) => {
    setAmount(event.target.value);
  };

  const handleButtonClick = (value) => {
    setAmount(value);
  };

  return (
    <Container maxWidth="sm">
      <Typography variant="h6" gutterBottom>
        Choose amount to add
      </Typography>
      <TextField
        label="Enter Amount"
        variant="outlined"
        fullWidth
        value={amount}
        onChange={handleAmountChange}
        InputProps={{
          startAdornment: <Typography variant="h6">₹</Typography>,
        }}
        helperText="Min: 50, Max: 10000"
        margin="normal"
      />
      <Grid container spacing={2}>
        {[100, 250, 500, 1000].map((value) => (
          <Grid item xs={6} sm={3} key={value}>
            <Button
              variant="contained"
              fullWidth
              onClick={() => handleButtonClick(value)}
            >
              ₹{value}
            </Button>
          </Grid>
        ))}
      </Grid>
    </Container>
  );
};

export default AddAmount;
