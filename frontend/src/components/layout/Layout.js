import React from 'react';
import { Box, Toolbar } from '@mui/material';
import Sidebar from './Sidebar';
import Navbar  from './Navbar';

const DRAWER_WIDTH = 260;

const Layout = ({ children, pageTitle }) => (
  <Box
    sx={{
      display: 'flex',
      bgcolor: '#f4f6f9',
      minHeight: '100vh',
      width: '100%'
    }}
  >
    <Sidebar />
    <Box
      component="main"
      sx={{
        flexGrow: 1,
        width: { sm: `calc(100% - ${DRAWER_WIDTH}px)` },
        ml:    { sm: `${DRAWER_WIDTH}px` },
        minHeight: '100vh',
        overflow: 'auto',
        display: 'flex',
        flexDirection: 'column'
      }}
    >
      <Navbar pageTitle={pageTitle} />
      <Toolbar />
      <Box
        sx={{
          p: 3,
          flexGrow: 1,
          width: '100%',
          maxWidth: '100%',
          boxSizing: 'border-box'
        }}
      >
        {children}
      </Box>
    </Box>
  </Box>
);

export default Layout;