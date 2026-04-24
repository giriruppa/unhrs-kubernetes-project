import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import {
  Drawer, List, ListItem, ListItemButton,
  ListItemIcon, ListItemText, Box, Typography,
  Avatar, Divider, Chip
} from '@mui/material';
import DashboardIcon     from '@mui/icons-material/Dashboard';
import PeopleIcon        from '@mui/icons-material/People';
import MedicalRecordIcon from '@mui/icons-material/Assignment';
import EventIcon         from '@mui/icons-material/Event';
import AdminIcon         from '@mui/icons-material/AdminPanelSettings';
import LocalHospitalIcon from '@mui/icons-material/LocalHospital';
import { useAuth } from '../../context/AuthContext';

const DRAWER_WIDTH = 260;

// Define nav items per role
const navItems = {
  admin: [
    { label: 'Dashboard',    path: '/dashboard',    icon: <DashboardIcon /> },
    { label: 'Patients',     path: '/patients',     icon: <PeopleIcon /> },
    { label: 'Records',      path: '/records',      icon: <MedicalRecordIcon /> },
    { label: 'Appointments', path: '/appointments', icon: <EventIcon /> },
    { label: 'Admin Panel',  path: '/admin',        icon: <AdminIcon /> },
  ],
  doctor: [
    { label: 'Dashboard',    path: '/dashboard',    icon: <DashboardIcon /> },
    { label: 'Patients',     path: '/patients',     icon: <PeopleIcon /> },
    { label: 'Records',      path: '/records',      icon: <MedicalRecordIcon /> },
    { label: 'Appointments', path: '/appointments', icon: <EventIcon /> },
  ],
  patient: [
    { label: 'Dashboard',    path: '/dashboard',    icon: <DashboardIcon /> },
    { label: 'My Records',   path: '/records',      icon: <MedicalRecordIcon /> },
    { label: 'Appointments', path: '/appointments', icon: <EventIcon /> },
  ]
};

const roleColors = {
  admin:   '#d32f2f',
  doctor:  '#1976d2',
  patient: '#388e3c'
};

const Sidebar = () => {
  const { user } = useAuth();
  const navigate  = useNavigate();
  const location  = useLocation();
  const items     = navItems[user?.role] || [];
  const roleColor = roleColors[user?.role] || '#1976d2';

  return (
    <Drawer variant="permanent" sx={{
      width: DRAWER_WIDTH,
      flexShrink: 0,
      '& .MuiDrawer-paper': {
        width: DRAWER_WIDTH,
        boxSizing: 'border-box',
        background: 'linear-gradient(180deg, #0a1628 0%, #1a237e 100%)',
        color: 'white',
        borderRight: 'none'
      }
    }}>

      {/* Logo */}
      <Box px={3} py={3} display="flex" alignItems="center" gap={1.5}>
        <LocalHospitalIcon sx={{ color: '#42a5f5', fontSize: 32 }} />
        <Box>
          <Typography fontWeight={800} fontSize={18} color="white" lineHeight={1}>
            UNHRS
          </Typography>
          <Typography fontSize={10} color="rgba(255,255,255,0.5)" letterSpacing={1}>
            HEALTHCARE PLATFORM
          </Typography>
        </Box>
      </Box>

      <Divider sx={{ borderColor: 'rgba(255,255,255,0.1)' }} />

      {/* User info */}
      <Box px={2.5} py={2}>
        <Box display="flex" alignItems="center" gap={1.5}
          sx={{ background: 'rgba(255,255,255,0.07)', borderRadius: 2, p: 1.5 }}>
          <Avatar sx={{ bgcolor: roleColor, width: 38, height: 38, fontSize: 16 }}>
            {user?.name?.charAt(0).toUpperCase()}
          </Avatar>
          <Box overflow="hidden">
            <Typography fontSize={13} fontWeight={600} color="white" noWrap>
              {user?.name}
            </Typography>
            <Chip label={user?.role?.toUpperCase()} size="small"
              sx={{
                bgcolor: `${roleColor}33`,
                color: 'white', fontSize: 9,
                height: 18, mt: 0.3
              }} />
          </Box>
        </Box>
      </Box>

      <Divider sx={{ borderColor: 'rgba(255,255,255,0.1)' }} />

      {/* Nav Items */}
      <List sx={{ px: 1.5, pt: 1 }}>
        {items.map((item) => {
          const isActive = location.pathname === item.path;
          return (
            <ListItem key={item.path} disablePadding sx={{ mb: 0.5 }}>
              <ListItemButton
                onClick={() => navigate(item.path)}
                sx={{
                  borderRadius: 2,
                  bgcolor: isActive ? 'rgba(66,165,245,0.2)' : 'transparent',
                  borderLeft: isActive ? '3px solid #42a5f5' : '3px solid transparent',
                  '&:hover': { bgcolor: 'rgba(255,255,255,0.08)' }
                }}>
                <ListItemIcon sx={{ color: isActive ? '#42a5f5' : 'rgba(255,255,255,0.6)', minWidth: 36 }}>
                  {item.icon}
                </ListItemIcon>
                <ListItemText
                  primary={item.label}
                  primaryTypographyProps={{
                    fontSize: 13.5,
                    fontWeight: isActive ? 600 : 400,
                    color: isActive ? '#42a5f5' : 'rgba(255,255,255,0.8)'
                  }} />
              </ListItemButton>
            </ListItem>
          );
        })}
      </List>
    </Drawer>
  );
};

export default Sidebar;