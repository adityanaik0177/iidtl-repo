import { createTheme } from '@mui/material/styles';

const ultraPremiumDark = createTheme({
  palette: {
    mode: 'dark',
    primary: {
      main: '#00f2fe',
      dark: '#4facfe',
    },
    secondary: {
      main: '#f093fb',
      dark: '#f5576c',
    },
    background: {
      default: 'transparent',
      paper: 'rgba(10, 15, 30, 0.3)', // Super extreme glass transparent depth
    },
    text: {
      primary: '#ffffff',
      secondary: '#a0aec0',
    },
    divider: 'rgba(255, 255, 255, 0.1)'
  },
  typography: {
    fontFamily: '"Inter", sans-serif',
    h3: { fontFamily: '"Outfit", sans-serif', fontWeight: 800, letterSpacing: '-0.02em' },
    h4: { fontFamily: '"Outfit", sans-serif', fontWeight: 800, letterSpacing: '-0.02em' },
    h5: { fontFamily: '"Outfit", sans-serif', fontWeight: 700, letterSpacing: '-0.01em' },
    h6: { fontFamily: '"Outfit", sans-serif', fontWeight: 600 },
    subtitle1: { fontWeight: 500, color: '#e2e8f0' },
    button: { fontFamily: '"Outfit", sans-serif', fontWeight: 700, letterSpacing: '0.5px' }
  },
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          textTransform: 'none',
          borderRadius: 30, 
          padding: '10px 24px',
          transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
        },
        contained: {
          background: 'linear-gradient(135deg, #00f2fe 0%, #4facfe 100%)',
          color: '#000',
          boxShadow: '0 8px 20px -6px rgba(0, 242, 254, 0.5)',
          '&:hover': { 
            boxShadow: '0 12px 25px -6px rgba(0, 242, 254, 0.8)',
            transform: 'translateY(-3px)'
          }
        },
        outlined: {
            borderColor: 'rgba(0, 242, 254, 0.5)',
            color: '#00f2fe',
            borderWidth: '2px',
            '&:hover': { borderWidth: '2px', backgroundColor: 'rgba(0, 242, 254, 0.1)', boxShadow: '0 0 15px rgba(0,242,254,0.3)' }
        }
      },
    },
    MuiPaper: {
      styleOverrides: {
        root: {
          backgroundImage: 'linear-gradient(145deg, rgba(255,255,255,0.08) 0%, rgba(0,0,0,0.1) 100%)',
          backdropFilter: 'blur(25px)',
          WebkitBackdropFilter: 'blur(25px)',
          borderRadius: 24,
          border: '1px solid rgba(255,255,255,0.1)',
          borderTop: '1px solid rgba(255,255,255,0.2)', // Top lighting reflection
          borderLeft: '1px solid rgba(255,255,255,0.15)',
          boxShadow: '0 8px 32px 0 rgba(0, 0, 0, 0.4)',
          transition: 'all 0.3s ease',
        }
      }
    },
    MuiTextField: {
      styleOverrides: {
        root: {
          '& .MuiOutlinedInput-root': {
            borderRadius: 12,
            backgroundColor: 'rgba(0,0,0,0.2)',
            transition: 'all 0.3s ease',
            fieldset: { border: 'none' }, // Remove default rigid border
            border: '1px solid rgba(255,255,255,0.08)',
            '&:hover': {
              backgroundColor: 'rgba(0,0,0,0.3)',
              boxShadow: '0 0 15px rgba(255,255,255,0.05)'
            },
            '&.Mui-focused': {
               backgroundColor: 'rgba(0,0,0,0.5)',
               border: '1px solid #00f2fe',
               boxShadow: '0 0 20px rgba(0, 242, 254, 0.25)',
            }
          }
        }
      }
    }
  }
});

export default ultraPremiumDark;
