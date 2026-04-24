import React, { useState } from 'react';
import {
  AppBar, Toolbar, Typography, Box, IconButton,
  Avatar, Menu, MenuItem, Divider, Chip
} from '@mui/material';
import LogoutIcon       from '@mui/icons-material/Logout';
import AccountCircle    from '@mui/icons-material/AccountCircle';
import NotificationsIcon from '@mui/icons-material/Notifications';
import { useAuth } from '../../context/AuthContext';
import { useNavigate } from 'react-router-dom';

const DRAWER_WIDTH = 260;

const Navbar = ({ pageTitle }) => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [anchor, setAnchor] = useState(null);

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const roleColors = { admin:'#d32f2f', doctor:'#1976d2', patient:'#388e3c' };

  return (
    <AppBar
  position="fixed"
  elevation={0}
  sx={{
    background: 'white',
    borderBottom: '1px solid #e0e0e0',
    ml: `${DRAWER_WIDTH}px`,
    width: `calc(100% - ${DRAWER_WIDTH}px)`
  }}
>
    

      <Toolbar sx={{ justifyContent: 'space-between' }}>
        <Typography variant="h6" fontWeight={600} color="text.primary">
          {pageTitle}
        </Typography>

        <Box display="flex" alignItems="center" gap={1}>
          <IconButton color="default">
            <NotificationsIcon />
          </IconButton>

          <Box display="flex" alignItems="center" gap={1}
            onClick={(e) => setAnchor(e.currentTarget)}
            sx={{ cursor: 'pointer', p: 1, borderRadius: 2,
              '&:hover': { bgcolor: '#f5f5f5' } }}>
            <Avatar sx={{
              bgcolor: roleColors[user?.role],
              width: 34, height: 34, fontSize: 14
            }}>
              {user?.name?.charAt(0).toUpperCase()}
            </Avatar>
            <Box>
              <Typography variant="body2" fontWeight={600} color="text.primary">
                {user?.name}
              </Typography>
              <Typography variant="caption" color="text.secondary">
                {user?.email}
              </Typography>
            </Box>
          </Box>

          <Menu anchorEl={anchor} open={Boolean(anchor)}
            onClose={() => setAnchor(null)}>
            <Box px={2} py={1}>
              <Typography fontWeight={600}>{user?.name}</Typography>
              <Chip label={user?.role?.toUpperCase()} size="small"
                sx={{ bgcolor: roleColors[user?.role], color: 'white', mt: 0.5 }} />
            </Box>
            <Divider />
            <MenuItem onClick={() => { navigate('/profile'); setAnchor(null); }}>
              <AccountCircle sx={{ mr: 1 }} fontSize="small" /> My Profile
            </MenuItem>
            <MenuItem onClick={handleLogout} sx={{ color: 'error.main' }}>
              <LogoutIcon sx={{ mr: 1 }} fontSize="small" /> Logout
            </MenuItem>
          </Menu>
        </Box>
      </Toolbar>
    </AppBar>
  );
};

export default Navbar;