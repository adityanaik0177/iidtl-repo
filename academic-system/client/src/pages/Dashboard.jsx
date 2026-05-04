import React, { useEffect, useState, useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import { ClassContext } from '../context/ClassContext';
import { Typography, Grid, Paper, Box, Chip, Button, TextField } from '@mui/material';
import { useSocket } from '../context/SocketContext';
import NotificationsActiveIcon from '@mui/icons-material/NotificationsActive';
import api from '../services/api';

const Dashboard = () => {
  const socket = useSocket();
  const { user } = useContext(AuthContext);
  const { activeClass } = useContext(ClassContext);
  const [notifications, setNotifications] = useState([]);
  const [assignments, setAssignments] = useState([]);
  
  // State for posting new assignments
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [deadline, setDeadline] = useState('');
  
  // State for live announcements
  const [announcementText, setAnnouncementText] = useState('');

  const fetchAssignments = async () => {
    if (!activeClass) return;
    try {
      const res = await api.get(`/assignments/${activeClass._id}`);
      if(res.data.success) {
        setAssignments(res.data.data);
      }
    } catch(err) {
      console.error(err);
    }
  }

  const fetchAnnouncements = async () => {
    if (!activeClass) return;
    try {
      const res = await api.get(`/announcements/${activeClass._id}`);
      if(res.data.success) {
        setNotifications(res.data.data);
      }
    } catch(err) {
      console.error(err);
    }
  }

  useEffect(() => {
    if (!activeClass) return;
    fetchAssignments();
    fetchAnnouncements();
    
    if (!socket) return;
    socket.emit('joinClassRoom', activeClass._id);

    socket.on('newAssignment', (data) => {
      setNotifications(prev => [data, ...prev]);
      fetchAssignments(); // Refresh assignments on socket emit
    });

    socket.on('newAnnouncement', (data) => {
      setNotifications(prev => [data, ...prev]);
    });

    return () => {
      socket.off('newAssignment');
      socket.off('newAnnouncement');
    };
  }, [socket, activeClass]);

  const handleCreateAnnouncement = async (e) => {
    e.preventDefault();
    if (!activeClass) return;
    try {
      await api.post('/announcements', { classId: activeClass._id, message: announcementText });
      setAnnouncementText('');
    } catch (err) {
      console.error("Failed to broadcast announcement", err);
    }
  };

  const handleCreateAssignment = async (e) => {
    e.preventDefault();
    if (!activeClass) return;
    try {
      await api.post('/assignments', { title, description, classId: activeClass._id, deadline: new Date(deadline).toISOString() });
      setTitle(''); setDescription(''); setDeadline('');
    } catch (err) {
      console.error("Failed to create assignment", err);
    }
  };

  if (!activeClass) {
    return (
      <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '80vh' }}>
        <Typography variant="h5" color="text.secondary">Please select or join a class from the Class Manager.</Typography>
      </Box>
    );
  }

  return (
    <Box>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 4 }}>
        <Typography variant="h4" sx={{ fontWeight: 700, color: 'white' }}>
          Dashboard Overview - {activeClass.name}
        </Typography>
      </Box>
      <Typography variant="h5" sx={{ mb: 3, fontWeight: 500 }}>Dashboard Overview</Typography>

      <Grid container spacing={3}>
        {/* Real-Time WebSocket Listener */}
        <Grid item xs={12} md={6}>
          <Paper elevation={1} sx={{ p: 3, borderRadius: 2, mb: 3 }}>
            <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                <NotificationsActiveIcon color="primary" sx={{ mr: 1 }} />
                <Typography variant="h6">Live Announcements</Typography>
            </Box>
            {notifications.length === 0 ? (
                <Typography color="text.secondary">Waiting for WebSocket events...</Typography>
            ) : (
                notifications.map((notif, idx) => (
                    <Box key={idx} sx={{ p: 2, mb: 1.5, borderLeft: 4, borderColor: 'primary.main', backgroundColor: 'background.paper', borderRadius: 2, boxShadow: '0 2px 10px rgba(0,0,0,0.1)', transition: 'transform 0.2s ease', '&:hover': { transform: 'translateX(4px)' } }}>
                        <Typography variant="body1" fontWeight="bold">{notif.message}</Typography>
                    </Box>
                ))
            )}
          </Paper>

          {/* Form to trigger API which in turn triggers Socket */}
          {(user?.role === 'Teacher' || user?.role === 'Admin') && (
            <>
              <Paper elevation={1} sx={{ p: 3, borderRadius: 2, mb: 3 }}>
               <Typography variant="h6" gutterBottom>Teacher Panel: Live Announcement</Typography>
               <form onSubmit={handleCreateAnnouncement}>
                  <TextField label="Announcement Message" value={announcementText} onChange={(e)=>setAnnouncementText(e.target.value)} fullWidth multiline rows={2} size="small" sx={{ mb: 2 }} required />
                  <Button type="submit" variant="contained" color="secondary">Broadcast Announcement</Button>
               </form>
              </Paper>
              
              <Paper elevation={1} sx={{ p: 3, borderRadius: 2 }}>
               <Typography variant="h6" gutterBottom>Teacher Panel: New Assignment</Typography>
               <form onSubmit={handleCreateAssignment}>
                  <TextField label="Assignment Title" value={title} onChange={(e)=>setTitle(e.target.value)} fullWidth size="small" sx={{ mb: 2 }} required />
                  <TextField label="Description" value={description} onChange={(e)=>setDescription(e.target.value)} fullWidth multiline rows={3} size="small" sx={{ mb: 2 }} />
                  <TextField type="date" label="Deadline" slotProps={{ inputLabel: { shrink: true } }} InputLabelProps={{ shrink: true }} value={deadline} onChange={(e)=>setDeadline(e.target.value)} fullWidth size="small" sx={{ mb: 2 }} required />
                  <Button type="submit" variant="contained" color="primary">Create & Broadcast Event</Button>
               </form>
              </Paper>
            </>
          )}
        </Grid>

        {/* Assignments DB View */}
        <Grid item xs={12} md={6}>
          <Paper elevation={1} sx={{ p: 3, borderRadius: 2, height: '100%' }}>
            <Typography variant="h6" gutterBottom>Database Assignments ({assignments.length})</Typography>
            {assignments.map(a => (
                <Paper key={a._id} elevation={0} sx={{ p: 2, mb: 2, border: 1, borderColor: 'divider', transition: 'all 0.2s ease', '&:hover': { transform: 'translateY(-3px)', borderColor: 'primary.main', boxShadow: '0 4px 15px rgba(59,130,246,0.15)' } }}>
                   <Typography variant="subtitle1" fontWeight={500}>{a.title}</Typography>
                   <Chip size="small" label={`Due: ${new Date(a.deadline).toLocaleDateString()}`} color={new Date(a.deadline) < new Date() ? 'error' : 'primary'} sx={{ mt: 1 }} />
                </Paper>
            ))}
          </Paper>
        </Grid>
      </Grid>
    </Box>
  );
};

export default Dashboard;
