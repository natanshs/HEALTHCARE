import React, { useState } from 'react';
import {
  AppBar,
  Toolbar,
  Typography,
  Button,
  Menu,
  MenuItem,
  IconButton,
  Box,
  useMediaQuery,
  useTheme,
  Slide,
} from '@mui/material';
import {
  Menu as MenuIcon,
  AccountCircle,
  ExitToApp,
  Dashboard,
  People,
  LocalHospital,
  Assignment,
} from '@mui/icons-material';
import { useNavigate, useLocation } from 'react-router-dom';
import { authService } from '../services/authService';

const Navbar = () => {
  const [anchorEl, setAnchorEl] = useState(null);
  const [mobileMenuAnchorEl, setMobileMenuAnchorEl] = useState(null);
  const navigate = useNavigate();
  const location = useLocation();
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));

  const handleProfileMenuOpen = (event) => {
    setAnchorEl(event.currentTarget);
  };

  const handleMobileMenuOpen = (event) => {
    setMobileMenuAnchorEl(event.currentTarget);
  };

  const handleMenuClose = () => {
    setAnchorEl(null);
    setMobileMenuAnchorEl(null);
  };

  const handleLogout = async () => {
    await authService.logout();
    navigate('/login');
    handleMenuClose();
  };

  const handleNavigation = (path) => {
    navigate(path);
    handleMenuClose();
  };

  const isActive = (path) => location.pathname === path;

  const navigationItems = [
    { path: '/dashboard', label: 'Dashboard', icon: <Dashboard /> },
    { path: '/patients', label: 'Patients', icon: <People /> },
    { path: '/doctors', label: 'Doctors', icon: <LocalHospital /> },
    { path: '/mappings', label: 'Mappings', icon: <Assignment /> },
  ];

  const renderMobileMenu = (
    <Slide direction="down" in={Boolean(mobileMenuAnchorEl)} timeout={300}>
      <Menu
        anchorEl={mobileMenuAnchorEl}
        anchorOrigin={{ vertical: 'top', horizontal: 'right' }}
        keepMounted
        transformOrigin={{ vertical: 'top', horizontal: 'right' }}
        open={Boolean(mobileMenuAnchorEl)}
        onClose={handleMenuClose}
      >
        {navigationItems.map((item) => (
          <MenuItem
            key={item.path}
            onClick={() => handleNavigation(item.path)}
            selected={isActive(item.path)}
            sx={{
              fontWeight: 700,
              color: isActive(item.path) ? theme.palette.primary.main : 'inherit',
            }}
          >
            {item.icon}
            <Typography sx={{ ml: 1, fontWeight: 700 }}>{item.label}</Typography>
          </MenuItem>
        ))}
        <MenuItem onClick={handleLogout} sx={{ fontWeight: 700 }}>
          <ExitToApp />
          <Typography sx={{ ml: 1, fontWeight: 700 }}>Logout</Typography>
        </MenuItem>
      </Menu>
    </Slide>
  );

  const renderProfileMenu = (
    <Slide direction="down" in={Boolean(anchorEl)} timeout={300}>
      <Menu
        anchorEl={anchorEl}
        anchorOrigin={{ vertical: 'top', horizontal: 'right' }}
        keepMounted
        transformOrigin={{ vertical: 'top', horizontal: 'right' }}
        open={Boolean(anchorEl)}
        onClose={handleMenuClose}
      >
        <MenuItem onClick={handleLogout} sx={{ fontWeight: 700 }}>
          <ExitToApp />
          <Typography sx={{ ml: 1, fontWeight: 700 }}>Logout</Typography>
        </MenuItem>
      </Menu>
    </Slide>
  );

  return (
    <AppBar position="static" elevation={2} sx={{ backgroundColor: theme.palette.primary.main }}>
      <Toolbar>
        {isMobile && (
          <IconButton
            edge="start"
            color="inherit"
            aria-label="menu"
            onClick={handleMobileMenuOpen}
            sx={{ mr: 2, transition: 'transform 0.3s ease', '&:hover': { transform: 'scale(1.1)' } }}
          >
            <MenuIcon />
          </IconButton>
        )}

        <Typography variant="h6" component="div" sx={{ flexGrow: 1, fontWeight: 700 }}>
          Healthcare System
        </Typography>

        {!isMobile && (
          <Box sx={{ display: 'flex', alignItems: 'center' }}>
            {navigationItems.map((item) => (
              <Button
                key={item.path}
                color="inherit"
                onClick={() => handleNavigation(item.path)}
                startIcon={item.icon}
                sx={{
                  mx: 1,
                  fontWeight: 700,
                  backgroundColor: isActive(item.path) ? theme.palette.secondary.main : 'transparent',
                  '&:hover': {
                    backgroundColor: theme.palette.secondary.main,
                    transform: 'translateY(-2px)',
                  },
                  transition: 'all 0.3s ease',
                }}
              >
                {item.label}
              </Button>
            ))}
          </Box>
        )}

        <IconButton
          edge="end"
          aria-label="account of current user"
          aria-controls="primary-search-account-menu"
          aria-haspopup="true"
          onClick={handleProfileMenuOpen}
          color="inherit"
          sx={{ transition: 'transform 0.3s ease', '&:hover': { transform: 'scale(1.1)' } }}
        >
          <AccountCircle />
        </IconButton>
      </Toolbar>

      {renderMobileMenu}
      {renderProfileMenu}
    </AppBar>
  );
};

export default Navbar;
