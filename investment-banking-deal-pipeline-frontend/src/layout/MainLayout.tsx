import { Box, Toolbar } from '@mui/material';
import { Outlet } from 'react-router-dom';
import Topbar from './components/Topbar';
import Sidebar from './components/Sidebar';

const MainLayout = () => {
  return (
    <Box sx={{ display: 'flex' }}>
      {/* Top bar */}
      <Topbar />

      {/* Sidebar */}
      <Sidebar />

      {/* Main content */}
      <Box
        component="main"
        sx={{
          flexGrow: 1,
          minHeight: '100vh',
          backgroundColor: '#f4f7fb',
          p: 3,
        }}
      >
        {/*  reserves space for AppBar height */}
        <Toolbar />

        <Outlet />
      </Box>
    </Box>
  );
};

export default MainLayout;
