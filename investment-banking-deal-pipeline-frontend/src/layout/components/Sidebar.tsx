import {
  Drawer,
  List,
  ListItemButton,
  ListItemText,
  Toolbar,
} from '@mui/material';
import { useNavigate } from 'react-router-dom';

const drawerWidth = 220;

const Sidebar = () => {
  const navigate = useNavigate();
  const role = localStorage.getItem('role');

  return (
    <Drawer
      variant="permanent"
      sx={{
        width: drawerWidth,
        flexShrink: 0,
        [`& .MuiDrawer-paper`]: {
          width: drawerWidth,
          boxSizing: 'border-box',
        },
      }}
    >
      <Toolbar />

      <List>
        {/* Dashboard */}
        <ListItemButton onClick={() => navigate('/')}>
          <ListItemText primary="Dashboard" />
        </ListItemButton>

        {/* Analytics – USER + ADMIN */}
        <ListItemButton onClick={() => navigate('/analytics')}>
          <ListItemText primary="Analytics" />
        </ListItemButton>

        {/* ADMIN ONLY */}
        {role === 'ADMIN' && (
          <>
            <ListItemButton onClick={() => navigate('/admin')}>
              <ListItemText primary="Admin Dashboard" />
            </ListItemButton>

            <ListItemButton onClick={() => navigate('/admin/users')}>
              <ListItemText primary="User Management" />
            </ListItemButton>
          </>
        )}
      </List>
    </Drawer>
  );
};

export default Sidebar;
