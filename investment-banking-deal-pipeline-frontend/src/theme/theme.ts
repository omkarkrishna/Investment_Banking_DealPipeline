import { createTheme } from '@mui/material/styles';

/* =======================
   LIGHT THEME
======================= */
export const lightTheme = createTheme({
  palette: {
    mode: 'light',
    primary: {
      main: '#1e3a8a', // banking blue
    },
    secondary: {
      main: '#2563eb',
    },
    background: {
      default: '#f4f7fb',
      paper: '#ffffff',
    },
  },
  typography: {
    fontFamily: 'Inter, Roboto, sans-serif',
    h4: {
      fontWeight: 700,
    },
    h6: {
      fontWeight: 600,
    },
    body1: {
      fontWeight: 500,
    },
  },
  shape: {
    borderRadius: 12,
  },
});

/* =======================
   DARK THEME
======================= */
export const darkTheme = createTheme({
  palette: {
    mode: 'dark',
    primary: {
      main: '#93c5fd',
    },
    secondary: {
      main: '#38bdf8',
    },
    background: {
      default: '#0f172a',
      paper: '#1e293b',
    },
  },
  typography: {
    fontFamily: 'Inter, Roboto, sans-serif',
    h4: {
      fontWeight: 700,
    },
    h6: {
      fontWeight: 600,
    },
    body1: {
      fontWeight: 500,
    },
  },
  shape: {
    borderRadius: 12,
  },
});
