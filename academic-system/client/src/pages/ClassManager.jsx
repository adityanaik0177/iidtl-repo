import React, { useContext, useState } from 'react';
import { Box, Typography, Paper, Grid, TextField, Button, Divider, Alert } from '@mui/material';
import { AuthContext } from '../context/AuthContext';
import { ClassContext } from '../context/ClassContext';
import AddCircleOutlineIcon from '@mui/icons-material/AddCircleOutlineOutlined';
import GroupAddIcon from '@mui/icons-material/GroupAdd';

const ClassManager = () => {
  const { user } = useContext(AuthContext);
  const { classes, activeClass, setActiveClass, createClass, joinClass } = useContext(ClassContext);
  
  const [className, setClassName] = useState('');
  const [classCode, setClassCode] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const handleCreate = async (e) => {
    e.preventDefault();
    setError(''); setSuccess('');
    try {
      const newClass = await createClass(className);
      setSuccess(`Class "${newClass.name}" created successfully! Invite code: ${newClass.code}`);
      setClassName('');
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to create class');
    }
  };

  const handleJoin = async (e) => {
    e.preventDefault();
    setError(''); setSuccess('');
    try {
      const joinedClass = await joinClass(classCode);
      setSuccess(`Successfully joined "${joinedClass.name}"!`);
      setClassCode('');
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to join class. Check your code.');
    }
  };

  return (
    <Box>
      <Typography variant="h5" sx={{ mb: 3, fontWeight: 500 }}>Classroom Management</Typography>
      
      {error && <Alert severity="error" sx={{ mb: 3 }}>{error}</Alert>}
      {success && <Alert severity="success" sx={{ mb: 3 }}>{success}</Alert>}

      <Grid container spacing={4}>
        <Grid item xs={12} md={6}>
          {user?.role === 'Teacher' || user?.role === 'Admin' ? (
            <Paper elevation={1} sx={{ p: 4, borderRadius: 3, height: '100%' }}>
              <Typography variant="h6" gutterBottom sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                <AddCircleOutlineIcon color="primary" /> Create a New Class
              </Typography>
              <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
                Create a virtual classroom and share the invite code with your students.
              </Typography>
              <form onSubmit={handleCreate}>
                <TextField 
                  label="Class Name" 
                  fullWidth 
                  value={className} 
                  onChange={(e) => setClassName(e.target.value)} 
                  required 
                  sx={{ mb: 3 }}
                  placeholder="e.g. Intro to Computer Science"
                />
                <Button variant="contained" type="submit" fullWidth>Create Class</Button>
              </form>
            </Paper>
          ) : (
            <Paper elevation={1} sx={{ p: 4, borderRadius: 3, height: '100%' }}>
              <Typography variant="h6" gutterBottom sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                <GroupAddIcon color="primary" /> Join a Class
              </Typography>
              {classes.length >= 1 ? (
                <Alert severity="info" sx={{ mt: 2 }}>
                  You are already enrolled in a class. Students are restricted to joining only one class.
                </Alert>
              ) : (
                <>
                  <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
                    Enter the 6-character invite code provided by your teacher.
                  </Typography>
                  <form onSubmit={handleJoin}>
                    <TextField 
                      label="Class Code" 
                      fullWidth 
                      value={classCode} 
                      onChange={(e) => setClassCode(e.target.value)} 
                      required 
                      sx={{ mb: 3 }}
                      placeholder="e.g. A1B2C3"
                    />
                    <Button variant="contained" type="submit" fullWidth>Join Class</Button>
                  </form>
                </>
              )}
            </Paper>
          )}
        </Grid>

        <Grid item xs={12} md={6}>
          <Paper elevation={1} sx={{ p: 4, borderRadius: 3, height: '100%' }}>
            <Typography variant="h6" gutterBottom>My Classes</Typography>
            <Divider sx={{ mb: 2 }} />
            {classes.length === 0 ? (
              <Typography color="text.secondary">You are not part of any classes yet.</Typography>
            ) : (
              <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                {classes.map(c => (
                  <Paper 
                    key={c._id} 
                    elevation={0}
                    onClick={() => setActiveClass(c)}
                    sx={{ 
                      p: 2, 
                      border: '2px solid', 
                      borderColor: activeClass?._id === c._id ? 'primary.main' : 'divider',
                      borderRadius: 2,
                      cursor: 'pointer',
                      transition: 'all 0.2s ease',
                      '&:hover': { borderColor: 'primary.light', transform: 'translateX(4px)' }
                    }}
                  >
                    <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <Typography variant="subtitle1" fontWeight={600}>{c.name}</Typography>
                      <Typography variant="caption" sx={{ fontFamily: 'monospace', bgcolor: 'rgba(255,255,255,0.1)', px: 1, py: 0.5, borderRadius: 1 }}>
                        Code: {c.code}
                      </Typography>
                    </Box>
                  </Paper>
                ))}
              </Box>
            )}
          </Paper>
        </Grid>
      </Grid>
    </Box>
  );
};

export default ClassManager;
