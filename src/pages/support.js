// pages/support.js

import React from 'react';
import { Button, Container, Box } from '@mui/material';
import WhatsAppIcon from '@mui/icons-material/WhatsApp';
import { Layout as DashboardLayout } from 'src/layouts/dashboard/layout';
import EmailIcon from '@mui/icons-material/Email';

const Page = () => {
  return (
    <Container maxWidth="sm" style={{ textAlign: 'center', marginTop: '50px' }}>
      <Box component="div">
        <img src="/assets/icons/customersupport.png" alt="Support" style={{ width: '100%', maxWidth: '300px', marginBottom: '30px' }} />
      </Box>
      <Box>
        <Button
          variant="contained"
          color="primary"
          startIcon={<WhatsAppIcon />}
          href="https://wa.me/919887164532"
          target="_blank"
          rel="noopener noreferrer"
          style={{ marginBottom: '20px', width: '100%' }}
        >
          Contact us on WhatsApp
        </Button>
      </Box>
      <Box>
        <Button
          variant="contained"
          color="secondary"
          startIcon={<EmailIcon />}
          href="mailto:borntowin428428@gmail.com"
          style={{ width: '100%' }}
        >
          Reach us via Email
        </Button>
      </Box>
    </Container>
  );
};

Page.getLayout = (page) => (
    <DashboardLayout>
      {page}
    </DashboardLayout>
  );
  
  export default Page;