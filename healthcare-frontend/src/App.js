import React from 'react';
import { Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { ThemeProvider, createTheme } from '@mui/material/styles';
import CssBaseline from '@mui/material/CssBaseline';
import { Box, Fade, Slide } from '@mui/material';
import Navbar from './components/Navbar';
import Login from './components/Login';
import Register from './components/Register';
import Dashboard from './components/Dashboard';
import PatientList from './components/PatientList';
import PatientForm from './components/PatientForm';
import DoctorList from './components/DoctorList';
import DoctorForm from './components/DoctorForm';
import MappingList from './components/MappingList';
import MappingForm from './components/MappingForm';
import { authService } from './services/authService';

const theme = createTheme({
  palette: {
    primary: {
      main: '#FF6B6B', // Coral red
    },
    secondary: {
      main: '#4ECDC4', // Teal
    },
    background: {
      default: '#F8F9FA', // Light gray
    },
    text: {
      primary: '#333', // Bold text
    },
    error: {
      main: '#D32F2F',
    },
    success: {
      main: '#388E3C',
    },
  },
  typography: {
    fontFamily: 'Roboto, sans-serif',
    fontWeightRegular: 400,
    fontWeightBold: 700,
  },
  shape: {
    borderRadius: 8,
  },
  transitions: {
    duration: {
      shortest: 150,
      shorter: 200,
      short: 250,
      standard: 300,
      complex: 375,
      enteringScreen: 225,
      leavingScreen: 195,
    },
    easing: {
      easeInOut: 'cubic-bezier(0.4, 0, 0.2, 1)',
      easeOut: 'cubic-bezier(0.0, 0, 0.2, 1)',
      easeIn: 'cubic-bezier(0.4, 0, 1, 1)',
      sharp: 'cubic-bezier(0.4, 0, 0.6, 1)',
    },
  },
});

function PrivateRoute({ children }) {
  return authService.isAuthenticated() ? children : <Navigate to="/login" />;
}

function App() {
  const location = useLocation();

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Box sx={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
        <Navbar />
        <Box component="main" sx={{ flexGrow: 1, p: 3 }}>
          <Fade in={true} timeout={300} key={location.pathname}>
            <Box>
              <Routes location={location}>
                <Route path="/login" element={<Login />} />
                <Route path="/register" element={<Register />} />
                <Route
                  path="/dashboard"
                  element={
                    <PrivateRoute>
                      <Slide direction="up" in={true} timeout={300}>
                        <Box>
                          <Dashboard />
                        </Box>
                      </Slide>
                    </PrivateRoute>
                  }
                />
                <Route
                  path="/patients"
                  element={
                    <PrivateRoute>
                      <Fade in={true} timeout={300}>
                        <Box>
                          <PatientList />
                        </Box>
                      </Fade>
                    </PrivateRoute>
                  }
                />
                <Route
                  path="/patients/new"
                  element={
                    <PrivateRoute>
                      <Slide direction="right" in={true} timeout={300}>
                        <Box>
                          <PatientForm />
                        </Box>
                      </Slide>
                    </PrivateRoute>
                  }
                />
                <Route
                  path="/patients/:id/edit"
                  element={
                    <PrivateRoute>
                      <Slide direction="right" in={true} timeout={300}>
                        <Box>
                          <PatientForm />
                        </Box>
                      </Slide>
                    </PrivateRoute>
                  }
                />
                <Route
                  path="/doctors"
                  element={
                    <PrivateRoute>
                      <Fade in={true} timeout={300}>
                        <Box>
                          <DoctorList />
                        </Box>
                      </Fade>
                    </PrivateRoute>
                  }
                />
                <Route
                  path="/doctors/new"
                  element={
                    <PrivateRoute>
                      <Slide direction="right" in={true} timeout={300}>
                        <Box>
                          <DoctorForm />
                        </Box>
                      </Slide>
                    </PrivateRoute>
                  }
                />
                <Route
                  path="/doctors/:id/edit"
                  element={
                    <PrivateRoute>
                      <Slide direction="right" in={true} timeout={300}>
                        <Box>
                          <DoctorForm />
                        </Box>
                      </Slide>
                    </PrivateRoute>
                  }
                />
                <Route
                  path="/mappings"
                  element={
                    <PrivateRoute>
                      <Fade in={true} timeout={300}>
                        <Box>
                          <MappingList />
                        </Box>
                      </Fade>
                    </PrivateRoute>
                  }
                />
                <Route
                  path="/mappings/new"
                  element={
                    <PrivateRoute>
                      <Slide direction="right" in={true} timeout={300}>
                        <Box>
                          <MappingForm />
                        </Box>
                      </Slide>
                    </PrivateRoute>
                  }
                />
                <Route
                  path="/mappings/:id/edit"
                  element={
                    <PrivateRoute>
                      <Slide direction="right" in={true} timeout={300}>
                        <Box>
                          <MappingForm />
                        </Box>
                      </Slide>
                    </PrivateRoute>
                  }
                />
                <Route path="/" element={<Navigate to="/dashboard" />} />
              </Routes>
            </Box>
          </Fade>
        </Box>
      </Box>
    </ThemeProvider>
  );
}

export default App;
