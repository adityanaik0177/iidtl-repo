import React, { useContext } from 'react';
import { ThemeProvider } from '@mui/material/styles';
import CssBaseline from '@mui/material/CssBaseline';
import theme from './theme';
import { SocketProvider } from './context/SocketContext';
import { ClassProvider } from './context/ClassContext';
import { Box } from '@mui/material';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';

import Sidebar from './components/Sidebar';
import Dashboard from './pages/Dashboard';
import CalendarView from './pages/CalendarView';
import LiveChat from './pages/LiveChat';
import Materials from './pages/Materials';
import ClassManager from './pages/ClassManager';
import Login from './pages/Login';
import Register from './pages/Register';
import Profile from './pages/Profile';
import SmartPlanner from './pages/SmartPlanner';
import ProtectedRoute from './components/ProtectedRoute';
import { AuthContext } from './context/AuthContext';

function AppContent() {
  const { user, loading } = useContext(AuthContext);

  if (loading) {
    return null; // Return null or a global loader while restoring session
  }

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <SocketProvider>
        <ClassProvider>
          <BrowserRouter>
          <Box sx={{ display: 'flex', minHeight: '100vh', backgroundColor: 'transparent' }}>
            {user && <Sidebar />}
            <Box component="main" sx={{ flexGrow: 1, p: { xs: 2, md: 4 } }}>
              <Routes>
                <Route path="/login" element={user ? <Navigate to="/" /> : <Login />} />
                <Route path="/register" element={user ? <Navigate to="/" /> : <Register />} />
                
                <Route path="/" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
                <Route path="/classes" element={<ProtectedRoute><ClassManager /></ProtectedRoute>} />
                <Route path="/calendar" element={<ProtectedRoute><CalendarView /></ProtectedRoute>} />
                <Route path="/chat" element={<ProtectedRoute><LiveChat /></ProtectedRoute>} />
                <Route path="/materials" element={<ProtectedRoute><Materials /></ProtectedRoute>} />
                <Route path="/planner" element={<ProtectedRoute><SmartPlanner /></ProtectedRoute>} />
                <Route path="/profile" element={<ProtectedRoute><Profile /></ProtectedRoute>} />
              </Routes>
            </Box>
          </Box>
        </BrowserRouter>
        </ClassProvider>
      </SocketProvider>
    </ThemeProvider>
  );
}

function App() {
  return <AppContent />;
}

export default App;
