import React, { useState, useEffect } from 'react';
import {
  Container,
  Grid,
  Typography,
  Box,
  Card,
  CardContent,
  CardActions,
  Button,
  CircularProgress,
  useTheme,
} from '@mui/material';
import {
  People,
  LocalHospital,
  Assignment,
  PersonAdd,
} from '@mui/icons-material';
import { useNavigate } from 'react-router-dom';
import { patientService } from '../services/patientService';
import { doctorService } from '../services/doctorService';
import { mappingService } from '../services/mappingService';

const Dashboard = () => {
  const [stats, setStats] = useState({
    patients: 0,
    doctors: 0,
    mappings: 0,
  });
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();
  const theme = useTheme();

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const [patientsRes, doctorsRes, mappingsRes] = await Promise.all([
          patientService.getPatients(),
          doctorService.getDoctors(),
          mappingService.getMappings(),
        ]);

        setStats({
          patients: patientsRes.count || patientsRes.length || 0,
          doctors: doctorsRes.count || doctorsRes.length || 0,
          mappings: mappingsRes.count || mappingsRes.length || 0,
        });
      } catch (error) {
        console.error('Error fetching dashboard stats:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchStats();
  }, []);

  const handleNavigation = (path) => {
    navigate(path);
  };

  const quickActions = [
    {
      title: 'Add Patient',
      description: 'Register a new patient',
      icon: <PersonAdd />,
      path: '/patients/new',
      color: theme.palette.primary.main,
    },
    {
      title: 'Add Doctor',
      description: 'Register a new doctor',
      icon: <LocalHospital />,
      path: '/doctors/new',
      color: theme.palette.secondary.main,
    },
    {
      title: 'Create Mapping',
      description: 'Assign patient to doctor',
      icon: <Assignment />,
      path: '/mappings/new',
      color: theme.palette.accent || '#FFD93D',
    },
  ];

  if (loading) {
    return (
      <Container maxWidth="lg" sx={{ mt: 4 }}>
        <Box sx={{ display: 'flex', justifyContent: 'center', mt: 4 }}>
          <CircularProgress />
        </Box>
      </Container>
    );
  }

  return (
    <Container maxWidth="lg" sx={{ mt: 4, mb: 4 }}>
      <Typography variant="h4" component="h1" gutterBottom sx={{ fontWeight: 700 }}>
        Dashboard
      </Typography>

      <Grid container spacing={3}>
        {/* Stats Cards */}
        <Grid item xs={12} sm={6} md={4}>
          <Card sx={{ height: '100%', borderRadius: 3 }} className="stagger-item">
            <CardContent>
              <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                <People sx={{ fontSize: 40, color: theme.palette.primary.main, mr: 2 }} />
                <Box>
                  <Typography variant="h4" component="div" sx={{ fontWeight: 700 }}>
                    {stats.patients}
                  </Typography>
                  <Typography color="text.secondary" sx={{ fontWeight: 500 }}>
                    Total Patients
                  </Typography>
                </Box>
              </Box>
            </CardContent>
            <CardActions>
              <Button size="small" onClick={() => handleNavigation('/patients')} sx={{ fontWeight: 700 }}>
                View All
              </Button>
            </CardActions>
          </Card>
        </Grid>

        <Grid item xs={12} sm={6} md={4}>
          <Card sx={{ height: '100%', borderRadius: 3 }} className="stagger-item">
            <CardContent>
              <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                <LocalHospital sx={{ fontSize: 40, color: theme.palette.secondary.main, mr: 2 }} />
                <Box>
                  <Typography variant="h4" component="div" sx={{ fontWeight: 700 }}>
                    {stats.doctors}
                  </Typography>
                  <Typography color="text.secondary" sx={{ fontWeight: 500 }}>
                    Total Doctors
                  </Typography>
                </Box>
              </Box>
            </CardContent>
            <CardActions>
              <Button size="small" onClick={() => handleNavigation('/doctors')} sx={{ fontWeight: 700 }}>
                View All
              </Button>
            </CardActions>
          </Card>
        </Grid>

        <Grid item xs={12} sm={6} md={4}>
          <Card sx={{ height: '100%', borderRadius: 3 }} className="stagger-item">
            <CardContent>
              <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                <Assignment sx={{ fontSize: 40, color: '#FFD93D', mr: 2 }} />
                <Box>
                  <Typography variant="h4" component="div" sx={{ fontWeight: 700 }}>
                    {stats.mappings}
                  </Typography>
                  <Typography color="text.secondary" sx={{ fontWeight: 500 }}>
                    Active Mappings
                  </Typography>
                </Box>
              </Box>
            </CardContent>
            <CardActions>
              <Button size="small" onClick={() => handleNavigation('/mappings')} sx={{ fontWeight: 700 }}>
                View All
              </Button>
            </CardActions>
          </Card>
        </Grid>

        {/* Quick Actions */}
        <Grid item xs={12}>
          <Typography variant="h5" component="h2" gutterBottom sx={{ mt: 4, fontWeight: 700 }}>
            Quick Actions
          </Typography>
          <Grid container spacing={3}>
            {quickActions.map((action, index) => (
              <Grid item xs={12} sm={6} md={4} key={index}>
                <Card
                  sx={{
                    height: '100%',
                    cursor: 'pointer',
                    borderRadius: 3,
                    transition: 'all 0.3s ease',
                    '&:hover': {
                      transform: 'translateY(-8px) scale(1.02)',
                      boxShadow: '0 8px 24px rgba(0,0,0,0.15)',
                    },
                  }}
                  onClick={() => handleNavigation(action.path)}
                  className="stagger-item"
                >
                  <CardContent>
                    <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                      <Box
                        sx={{
                          backgroundColor: action.color,
                          borderRadius: '50%',
                          p: 1.5,
                          mr: 2,
                          color: 'white',
                          transition: 'transform 0.3s ease',
                          '&:hover': { transform: 'scale(1.1)' },
                        }}
                      >
                        {action.icon}
                      </Box>
                      <Box>
                        <Typography variant="h6" component="div" sx={{ fontWeight: 700 }}>
                          {action.title}
                        </Typography>
                        <Typography variant="body2" color="text.secondary" sx={{ fontWeight: 500 }}>
                          {action.description}
                        </Typography>
                      </Box>
                    </Box>
                  </CardContent>
                </Card>
              </Grid>
            ))}
          </Grid>
        </Grid>
      </Grid>
    </Container>
  );
};

export default Dashboard;
