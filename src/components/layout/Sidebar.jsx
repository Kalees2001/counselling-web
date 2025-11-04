import React from 'react';
import {
  Drawer,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  Divider,
  Box,
} from '@mui/material';
import {
  Dashboard,
  CalendarToday,
  Person,
  SupervisorAccount,
  Settings,
} from '@mui/icons-material';
import { useNavigate, useLocation } from 'react-router-dom';
import { useSelector } from 'react-redux';

const Sidebar = ({ open, onClose, variant }) => {
  const navigate = useNavigate();
  const location = useLocation();
  const { user } = useSelector((state) => state.auth);

  const menuItems = [
    // Common items
    { text: 'Dashboard', icon: <Dashboard />, path: '/dashboard' },
    { text: 'Bookings', icon: <CalendarToday />, path: '/bookings' },
    { text: 'Profile', icon: <Person />, path: '/profile' },
    
    // Admin items
    ...(user?.role === 'ADMIN' ? [
      { text: 'Manage Physios', icon: <SupervisorAccount />, path: '/admin/physios' },
      { text: 'Settings', icon: <Settings />, path: '/admin/settings' },
    ] : []),
    
    // Physio items
    ...(user?.role === 'PHYSIO' ? [
      { text: 'My Schedule', icon: <CalendarToday />, path: '/physio/schedule' },
    ] : []),
  ];

  const drawerContent = (
    <Box sx={{ width: 240 }}>
      <List>
        {menuItems.map((item) => (
          <ListItem
            button
            key={item.text}
            onClick={() => {
              navigate(item.path);
              if (variant === 'temporary') onClose();
            }}
            selected={location.pathname === item.path}
          >
            <ListItemIcon>{item.icon}</ListItemIcon>
            <ListItemText primary={item.text} />
          </ListItem>
        ))}
      </List>
      <Divider />
    </Box>
  );

  return (
    <Drawer
      variant={variant}
      open={open}
      onClose={onClose}
      sx={{
        width: 240,
        flexShrink: 0,
        '& .MuiDrawer-paper': {
          width: 240,
          boxSizing: 'border-box',
          mt: '64px',
          height: 'calc(100% - 64px)',
        },
      }}
    >
      {drawerContent}
    </Drawer>
  );
};

export default Sidebar;