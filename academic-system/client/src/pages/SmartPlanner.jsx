import React, { useState } from 'react';
import { Box, Typography, Paper, TextField, Button, CircularProgress, Chip, Grid } from '@mui/material';
import AutoAwesomeIcon from '@mui/icons-material/AutoAwesome';
import EventAvailableIcon from '@mui/icons-material/EventAvailable';
import api from '../services/api';

const SmartPlanner = () => {
  const [topic, setTopic] = useState('');
  const [deadline, setDeadline] = useState('');
  const [loading, setLoading] = useState(false);
  const [plan, setPlan] = useState([]);
  const [error, setError] = useState(null);

  const handleGenerate = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setPlan([]);

    try {
      const res = await api.post('/ai/plan', { topic, deadline });
      if (res.data.success) {
        setPlan(res.data.plan);
      } else {
        setError(res.data.message);
      }
    } catch (err) {
      console.error(err);
      setError(err.response?.data?.message || 'An error occurred while generating the plan. Did you set GROQ_API_KEY in server/.env?');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Box>
      <Box sx={{ display: 'flex', alignItems: 'center', mb: 3, gap: 1.5 }}>
        <AutoAwesomeIcon sx={{ color: '#f093fb', fontSize: 32 }} />
        <Typography variant="h4" sx={{ fontWeight: 800, color: 'white', fontFamily: 'Outfit' }}>Smart Study Planner</Typography>
      </Box>
      <Typography variant="body1" sx={{ color: 'text.secondary', mb: 4, maxWidth: 600 }}>
        Let AI break down your massive assignments or exam prep into a highly manageable, day-by-day study schedule.
      </Typography>

      <Grid container spacing={4}>
        <Grid item xs={12} md={5}>
          <Paper elevation={0} sx={{ p: 4, borderRadius: 4, background: 'rgba(30, 41, 59, 0.7)', backdropFilter: 'blur(20px)' }}>
            <Typography variant="h6" sx={{ mb: 3, fontWeight: 600, color: 'white' }}>Task Details</Typography>
            <form onSubmit={handleGenerate}>
              <TextField 
                label="What do you need to study/complete?" 
                fullWidth 
                multiline
                rows={4}
                required
                value={topic}
                onChange={(e) => setTopic(e.target.value)}
                sx={{ mb: 3 }}
                placeholder="e.g. Prepare for Database Management Systems final exam covering SQL, Normalization, and NoSQL."
              />
              <TextField 
                type="date" 
                label="Target Completion Date" 
                fullWidth 
                required
                value={deadline}
                onChange={(e) => setDeadline(e.target.value)}
                slotProps={{ inputLabel: { shrink: true } }}
                InputLabelProps={{ shrink: true }}
                sx={{ mb: 4 }}
              />
              <Button 
                type="submit" 
                variant="contained" 
                fullWidth 
                disabled={loading}
                startIcon={loading ? <CircularProgress size={20} color="inherit" /> : <AutoAwesomeIcon />}
                sx={{ py: 1.5, borderRadius: 3 }}
              >
                {loading ? 'Generating Plan...' : 'Generate Magic Plan'}
              </Button>
              {error && (
                <Typography color="error" sx={{ mt: 2, textAlign: 'center', fontSize: '0.9rem' }}>
                  {error}
                </Typography>
              )}
            </form>
          </Paper>
        </Grid>

        <Grid item xs={12} md={7}>
          {plan.length > 0 ? (
            <Box>
              <Typography variant="h6" sx={{ mb: 3, fontWeight: 600, color: 'white' }}>Your Custom Schedule</Typography>
              {plan.map((step, idx) => (
                <Paper 
                  key={idx} 
                  elevation={0}
                  sx={{ 
                    p: 3, 
                    mb: 2, 
                    borderRadius: 3, 
                    borderLeft: '4px solid #00f2fe',
                    background: 'rgba(15, 23, 42, 0.6)',
                    transition: 'transform 0.2s',
                    '&:hover': { transform: 'translateX(4px)', background: 'rgba(15, 23, 42, 0.8)' }
                  }}
                >
                  <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 1 }}>
                    <Typography variant="subtitle1" sx={{ fontWeight: 700, color: '#00f2fe' }}>
                      {step.day}
                    </Typography>
                    <Chip size="small" icon={<EventAvailableIcon fontSize="small" />} label={`~${step.estimatedHours} hrs`} sx={{ background: 'rgba(255,255,255,0.1)', color: 'white' }} />
                  </Box>
                  <Typography variant="body1" sx={{ color: 'rgba(255,255,255,0.85)', lineHeight: 1.6 }}>
                    {step.task}
                  </Typography>
                </Paper>
              ))}
            </Box>
          ) : (
            <Box sx={{ height: '100%', minHeight: 300, display: 'flex', alignItems: 'center', justifyContent: 'center', border: '1px dashed rgba(255,255,255,0.2)', borderRadius: 4 }}>
              <Typography sx={{ color: 'text.secondary', textAlign: 'center', px: 3 }}>
                Enter your topic and deadline to see your AI-generated daily study schedule appear here.
              </Typography>
            </Box>
          )}
        </Grid>
      </Grid>
    </Box>
  );
};

export default SmartPlanner;
