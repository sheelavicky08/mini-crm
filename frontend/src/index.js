import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import { createTheme, ThemeProvider } from '@mui/material/styles';
import CssBaseline from '@mui/material/CssBaseline';

const theme = createTheme({
  palette: {
    mode: 'dark',
    background: {
      default: '#0a0a0a',
      paper: '#0f0f0f',
    },
  },
  components: {
    MuiDialog: {
      styleOverrides: {
        paper: {
          backgroundColor: '#0f0f0f',
          backgroundImage: 'none',
          // Custom scrollbar
          '& *::-webkit-scrollbar': {
            width: '6px',
          },
          '& *::-webkit-scrollbar-track': {
            background: '#1a1a1a',
          },
          '& *::-webkit-scrollbar-thumb': {
            background: '#B8860B',
            borderRadius: '3px',
          },
          '& *::-webkit-scrollbar-thumb:hover': {
            background: '#FFD700',
          },
        },
      },
    },
    MuiDialogTitle: {
      styleOverrides: { root: { backgroundColor: '#0f0f0f' } },
    },
    MuiDialogContent: {
      styleOverrides: { root: { backgroundColor: '#0f0f0f' } },
    },
    MuiDialogActions: {
      styleOverrides: { root: { backgroundColor: '#0f0f0f' } },
    },
  },
});

const globalStyle = document.createElement('style');
globalStyle.innerHTML = `
  ::-webkit-scrollbar { width: 6px; }
  ::-webkit-scrollbar-track { background: #1a1a1a; }
  ::-webkit-scrollbar-thumb { background: #B8860B; border-radius: 3px; }
  ::-webkit-scrollbar-thumb:hover { background: #FFD700; }
  body { background: #0a0a0a; margin: 0; }
`;
document.head.appendChild(globalStyle);

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <App />
    </ThemeProvider>
  </React.StrictMode>
);