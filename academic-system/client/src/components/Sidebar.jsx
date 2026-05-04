import React, { useContext } from 'react';
import { Box, List, ListItem, ListItemButton, ListItemIcon, ListItemText, Typography, Divider, Avatar, IconButton } from '@mui/material';
import DashboardIcon from '@mui/icons-material/Dashboard';
import CalendarMonthIcon from '@mui/icons-material/CalendarMonth';
import ChatIcon from '@mui/icons-material/Chat';
import LibraryBooksIcon from '@mui/icons-material/LibraryBooks';
import AutoAwesomeIcon from '@mui/icons-material/AutoAwesome';
import LogoutIcon from '@mui/icons-material/Logout';
import { useNavigate, useLocation } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import { ClassContext } from '../context/ClassContext';
import ClassIcon from '@mui/icons-material/Class';

const Sidebar = () => {
  const { user, logout } = useContext(AuthContext);
  const { activeClass } = useContext(ClassContext);
  const navigate = useNavigate();
  const location = useLocation();

  const menuItems = [
    { text: 'Classes', icon: <ClassIcon />, path: '/classes' },
    { text: 'Dashboard', icon: <DashboardIcon />, path: '/' },
    { text: 'Calendar', icon: <CalendarMonthIcon />, path: '/calendar' },
    { text: 'AI Planner', icon: <AutoAwesomeIcon sx={{ color: '#00f2fe' }} />, path: '/planner' },
    { text: 'Live Chat', icon: <ChatIcon />, path: '/chat' },
    { text: 'Materials', icon: <LibraryBooksIcon />, path: '/materials' },
  ];

  return (
    <Box sx={{ 
      width: 260, 
      borderRight: 1, 
      borderColor: 'divider', 
      backgroundColor: 'rgba(15, 23, 42, 0.4)', 
      backdropFilter: 'blur(20px)',
      height: '100vh',
      display: 'flex',
      flexDirection: 'column'
    }}>
      <Box sx={{ p: 4, display: 'flex', alignItems: 'center', gap: 2 }}>
        <Box sx={{ width: 36, height: 36, borderRadius: '50%', background: 'linear-gradient(135deg, #00f2fe, #4facfe)', boxShadow: '0 0 20px rgba(0,242,254, 0.6)' }} />
        <Typography variant="h5" sx={{ 
          fontFamily: 'Outfit', 
          fontWeight: 800, 
          background: 'linear-gradient(45deg, #00f2fe, #f093fb, #4facfe)', 
          backgroundSize: '200% auto',
          WebkitBackgroundClip: 'text', 
          WebkitTextFillColor: 'transparent',
        }}>Class Manager</Typography>
      </Box>
      <List>
        {menuItems.map((item) => (
          <ListItem key={item.text} disablePadding>
            <ListItemButton 
              selected={location.pathname === item.path}
              onClick={() => navigate(item.path)}
              sx={{ 
                  borderRadius: '0 24px 24px 0', 
                  mb: 1, 
                  mr: 2,
                  py: 1.5,
                  transition: 'all 0.2s ease',
                  '&.Mui-selected': { 
                    backgroundColor: 'rgba(0, 242, 254, 0.15)', 
                    color: '#00f2fe',
                    borderLeft: '4px solid #00f2fe',
                    paddingLeft: '12px',
                    boxShadow: 'inset 4px 0 10px -4px rgba(0,242,254,0.5)'
                  },
                  '&.Mui-selected:hover': { backgroundColor: 'rgba(0, 242, 254, 0.2)' },
                  '&:hover:not(.Mui-selected)': {
                     backgroundColor: 'rgba(255,255,255,0.03)',
                     transform: 'translateX(4px)'
                  }
              }}
            >
              <ListItemIcon sx={{ color: location.pathname === item.path ? 'primary.main' : 'text.secondary' }}>
                {item.icon}
              </ListItemIcon>
              <ListItemText 
                primary={item.text} 
                primaryTypographyProps={{ fontWeight: location.pathname === item.path ? 500 : 400 }} 
              />
            </ListItemButton>
          </ListItem>
        ))}
      </List>

      {/* Spacer to push user profile to bottom */}
      <Box sx={{ flexGrow: 1 }} />
      
      {/* Active Class Info */}
      <Box sx={{ p: 2, mb: 1, mx: 2, borderRadius: 2, background: 'rgba(0, 242, 254, 0.05)', border: '1px solid rgba(0, 242, 254, 0.2)' }}>
        <Typography variant="overline" sx={{ color: 'primary.main', display: 'block', lineHeight: 1 }}>Active Class</Typography>
        <Typography variant="body2" sx={{ fontWeight: 600, color: 'white', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
          {activeClass ? activeClass.name : 'No Class Selected'}
        </Typography>
      </Box>

      <Divider sx={{ borderColor: 'rgba(255,255,255,0.1)' }} />
      
      {/* User Profile Section */}
      <Box sx={{ p: 2, display: 'flex', alignItems: 'center', gap: 2 }}>
        <Box 
          sx={{ display: 'flex', alignItems: 'center', gap: 1.5, flexGrow: 1, cursor: 'pointer', p: 1, borderRadius: 2, transition: 'background 0.2s', '&:hover': { background: 'rgba(255,255,255,0.05)' } }}
          onClick={() => navigate('/profile')}
        >
          <Avatar sx={{ width: 40, height: 40, background: 'linear-gradient(135deg, #00f2fe 0%, #4facfe 100%)' }}>
            {user?.fullName?.charAt(0).toUpperCase()}
          </Avatar>
          <Box sx={{ overflow: 'hidden' }}>
            <Typography variant="body2" sx={{ fontWeight: 600, color: 'white', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
              {user?.fullName}
            </Typography>
            <Typography variant="caption" sx={{ color: 'text.secondary' }}>
              {user?.role}
            </Typography>
          </Box>
        </Box>
        <IconButton onClick={logout} sx={{ color: 'text.secondary', '&:hover': { color: 'error.main', background: 'rgba(244, 67, 54, 0.1)' } }}>
          <LogoutIcon />
        </IconButton>
      </Box>
    </Box>
  );
};

export default Sidebar;
