import React, { useState, useEffect, useContext } from 'react';
import FullCalendar from '@fullcalendar/react';
import dayGridPlugin from '@fullcalendar/daygrid';
import listPlugin from '@fullcalendar/list';
import interactionPlugin from '@fullcalendar/interaction';
import { Paper, Typography, Box, useMediaQuery, useTheme, Button, Dialog, DialogTitle, DialogContent, DialogActions, TextField, FormControl, InputLabel, Select, MenuItem } from '@mui/material';
import api from '../services/api';
import { AuthContext } from '../context/AuthContext';

const CalendarView = () => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));
  const { user } = useContext(AuthContext);

  const [events, setEvents] = useState([]);
  const [open, setOpen] = useState(false);
  const classId = '65f01234b5c678a90123abcd'; // Demo class ID

  // Dialog state
  const [title, setTitle] = useState('');
  const [type, setType] = useState('Quiz');
  const [date, setDate] = useState('');

  const fetchEvents = async () => {
      try {
          const res = await api.get(`/activities/${classId}`);
          if (res.data.success) {
              const formattedEvents = res.data.data.map(act => ({
                  id: act._id,
                  title: `${act.type}: ${act.title}`,
                  date: new Date(act.scheduledDate).toISOString().split('T')[0],
                  color: act.type === 'Exam' ? '#ea4335' : '#34a853'
              }));
              setEvents(formattedEvents);
          }
      } catch (err) {
          console.error(err);
      }
  };

  useEffect(() => {
    fetchEvents();
  }, []);

  const handleSave = async () => {
      try {
          await api.post('/activities', {
              title, type, classId, scheduledDate: new Date(date).toISOString()
          });
          setOpen(false);
          fetchEvents();
      } catch (err) {
          console.error(err);
      }
  }

  return (
    <Box>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
         <Typography variant="h5" sx={{ fontWeight: 500 }}>Academic Calendar & Deadlines</Typography>
         {(user?.role === 'Teacher' || user?.role === 'Admin') && (
            <Button variant="contained" onClick={() => setOpen(true)}>Add Activity</Button>
         )}
      </Box>

      <Paper elevation={1} sx={{ p: { xs: 1, md: 3 }, borderRadius: 2, '& .fc-toolbar-title': { fontSize: '1.25rem' } }}>
        <FullCalendar
          plugins={[dayGridPlugin, listPlugin, interactionPlugin]}
          initialView={isMobile ? 'listWeek' : 'dayGridMonth'}
          headerToolbar={{
            left: 'prev,next today',
            center: 'title',
            right: 'dayGridMonth,listWeek'
          }}
          events={events}
          height="auto"
        />
      </Paper>

      <Dialog open={open} onClose={() => setOpen(false)}>
         <DialogTitle>Add New CIE Activity</DialogTitle>
         <DialogContent sx={{ minWidth: 400 }}>
             <TextField fullWidth label="Title (e.g. IA-1)" value={title} onChange={e=>setTitle(e.target.value)} sx={{ mt: 2, mb: 3 }} />
             <FormControl fullWidth sx={{ mb: 3 }}>
                <InputLabel>Type</InputLabel>
                <Select value={type} label="Type" onChange={e=>setType(e.target.value)}>
                   <MenuItem value="Quiz">Quiz</MenuItem>
                   <MenuItem value="Exam">Exam</MenuItem>
                   <MenuItem value="Project">Project</MenuItem>
                   <MenuItem value="Presentation">Presentation</MenuItem>
                </Select>
             </FormControl>
             <TextField fullWidth type="date" label="Date" slotProps={{ inputLabel: { shrink: true } }} InputLabelProps={{ shrink: true }} value={date} onChange={e=>setDate(e.target.value)} />
         </DialogContent>
         <DialogActions>
             <Button onClick={() => setOpen(false)}>Cancel</Button>
             <Button variant="contained" onClick={handleSave}>Save Activity</Button>
         </DialogActions>
      </Dialog>
    </Box>
  );
};

export default CalendarView;
