import React, { useContext } from 'react';
import { Box, Paper, Typography, Avatar, Grid, Chip } from '@mui/material';
import { AuthContext } from '../context/AuthContext';
import EmailIcon from '@mui/icons-material/Email';
import BadgeIcon from '@mui/icons-material/Badge';
import SchoolIcon from '@mui/icons-material/School';

const Profile = () => {
  const { user } = useContext(AuthContext);

  if (!user) return null;

  return (
    <Box>
      <Typography variant="h4" sx={{ mb: 4, fontWeight: 700, color: 'white' }}>
        My Profile
      </Typography>

      <Paper 
        elevation={0}
        sx={{
          p: 4,
          background: 'rgba(30, 41, 59, 0.7)',
          backdropFilter: 'blur(20px)',
          borderRadius: 4,
          border: '1px solid rgba(255, 255, 255, 0.1)',
        }}
      >
        <Grid container spacing={4} alignItems="center">
          <Grid item xs={12} md={4} sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
            <Avatar 
              sx={{ 
                width: 150, 
                height: 150, 
                mb: 2,
                fontSize: '4rem',
                background: 'linear-gradient(135deg, #00f2fe 0%, #4facfe 100%)',
                boxShadow: '0 8px 32px rgba(0, 242, 254, 0.3)'
              }}
            >
              {user.fullName.charAt(0).toUpperCase()}
            </Avatar>
            <Chip 
              label={user.role} 
              color={user.role === 'Admin' ? 'error' : user.role === 'Teacher' ? 'warning' : 'primary'}
              sx={{ fontWeight: 600, fontSize: '1rem', px: 2, py: 2.5, borderRadius: 2 }}
            />
          </Grid>
          
          <Grid item xs={12} md={8}>
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
              <Box>
                <Typography variant="overline" sx={{ color: 'text.secondary', display: 'flex', alignItems: 'center', gap: 1 }}>
                  <BadgeIcon fontSize="small" /> Full Name
                </Typography>
                <Typography variant="h5" sx={{ color: 'white', fontWeight: 600 }}>
                  {user.fullName}
                </Typography>
              </Box>

              <Box>
                <Typography variant="overline" sx={{ color: 'text.secondary', display: 'flex', alignItems: 'center', gap: 1 }}>
                  <EmailIcon fontSize="small" /> Email Address
                </Typography>
                <Typography variant="h6" sx={{ color: 'rgba(255,255,255,0.8)' }}>
                  {user.email}
                </Typography>
              </Box>

              <Box>
                <Typography variant="overline" sx={{ color: 'text.secondary', display: 'flex', alignItems: 'center', gap: 1 }}>
                  <SchoolIcon fontSize="small" /> Account ID
                </Typography>
                <Typography variant="body1" sx={{ color: 'rgba(255,255,255,0.6)', fontFamily: 'monospace' }}>
                  {user._id}
                </Typography>
              </Box>
            </Box>
          </Grid>
        </Grid>
      </Paper>
    </Box>
  );
};

export default Profile;
