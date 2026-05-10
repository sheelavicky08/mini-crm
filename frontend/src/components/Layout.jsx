import { Box, Drawer, List, ListItemButton, ListItemText,
         AppBar, Toolbar, Typography, Button, Avatar } from '@mui/material';
import { Outlet, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import DashboardIcon from '@mui/icons-material/Dashboard';
import PeopleIcon from '@mui/icons-material/People';
import BusinessIcon from '@mui/icons-material/Business';
import TaskIcon from '@mui/icons-material/Task';

const SIDEBAR_WIDTH = 240;

const navItems = [
  { label: 'Dashboard', path: '/', icon: <DashboardIcon /> },
  { label: 'Leads', path: '/leads', icon: <PeopleIcon /> },
  { label: 'Companies', path: '/companies', icon: <BusinessIcon /> },
  { label: 'Tasks', path: '/tasks', icon: <TaskIcon /> },
];

export default function Layout() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  return (
    <Box sx={{ display: 'flex', minHeight: '100vh', bgcolor: '#0a0a0a' }}>
      {/* Sidebar */}
      <Drawer variant="permanent" sx={{
        width: SIDEBAR_WIDTH,
        '& .MuiDrawer-paper': {
          width: SIDEBAR_WIDTH,
          boxSizing: 'border-box',
          background: 'linear-gradient(180deg, #1a1a1a 0%, #0d0d0d 100%)',
          borderRight: '1px solid #B8860B',
        }
      }}>
        {/* Logo */}
        <Box sx={{ p: 3, borderBottom: '1px solid #B8860B' }}>
          <Typography variant="h5" sx={{
            fontWeight: 'bold',
            background: 'linear-gradient(90deg, #FFD700, #B8860B)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            letterSpacing: 2,
          }}>
            ◆ MINI CRM
          </Typography>
          <Typography variant="caption" sx={{ color: '#888', letterSpacing: 1 }}>
            PREMIUM EDITION
          </Typography>
        </Box>

        {/* Nav Items */}
        <List sx={{ mt: 2 }}>
          {navItems.map(item => {
            const isActive = location.pathname === item.path;
            return (
              <ListItemButton key={item.path} onClick={() => navigate(item.path)}
                sx={{
                  mx: 1, mb: 0.5, borderRadius: 2,
                  bgcolor: isActive ? 'rgba(184,134,11,0.2)' : 'transparent',
                  borderLeft: isActive ? '3px solid #FFD700' : '3px solid transparent',
                  color: isActive ? '#FFD700' : '#888',
                  '&:hover': { bgcolor: 'rgba(184,134,11,0.1)', color: '#FFD700' },
                  transition: 'all 0.2s',
                  gap: 1.5,
                }}>
                {item.icon}
                <ListItemText primary={item.label}
                  primaryTypographyProps={{ fontWeight: isActive ? 'bold' : 'normal' }} />
              </ListItemButton>
            );
          })}
        </List>
      </Drawer>

      {/* Main Content */}
      <Box sx={{ flexGrow: 1, display: 'flex', flexDirection: 'column' }}>
        {/* Topbar */}
        <AppBar position="static" sx={{
          background: 'linear-gradient(90deg, #1a1a1a, #0d0d0d)',
          borderBottom: '1px solid #B8860B',
          boxShadow: 'none',
        }}>
          <Toolbar sx={{ justifyContent: 'flex-end', gap: 2 }}>
            <Avatar sx={{ bgcolor: '#B8860B', width: 32, height: 32, fontSize: 14 }}>
              {user?.name?.charAt(0)}
            </Avatar>
            <Typography sx={{ color: '#FFD700', fontWeight: 'bold' }}>
              {user?.name}
            </Typography>
            <Button variant="outlined" size="small" onClick={logout}
              sx={{
                borderColor: '#B8860B', color: '#FFD700',
                '&:hover': { bgcolor: '#B8860B', color: '#000' }
              }}>
              Logout
            </Button>
          </Toolbar>
        </AppBar>

        {/* Page Content */}
        <Box sx={{
          flexGrow: 1, p: 3,
          background: 'linear-gradient(135deg, #0a0a0a 0%, #1a1a1a 50%, #0d0d0d 100%)',
          minHeight: '100vh',
        }}>
          <Outlet />
        </Box>
      </Box>
    </Box>
  );
}