import React, { useState, useEffect } from 'react';
import {
  Container,
  Typography,
  Box,
  Button,
  TextField,
  InputAdornment,
  Card,
  CardContent,
  CardActions,
  Grid,
  Chip,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Alert,
  CircularProgress,
  Pagination,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
} from '@mui/material';
import {
  Search,
  Add,
  Edit,
  Delete,
  LocalHospital,
  Phone,
  Email,
  Work,
} from '@mui/icons-material';
import { useNavigate } from 'react-router-dom';
import { doctorService } from '../services/doctorService';

const DoctorList = () => {
  const [doctors, setDoctors] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [specializationFilter, setSpecializationFilter] = useState('');
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [doctorToDelete, setDoctorToDelete] = useState(null);
  const [error, setError] = useState('');
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const navigate = useNavigate();

  const specializations = [
    'General Medicine',
    'Cardiology',
    'Dermatology',
    'Neurology',
    'Orthopedics',
    'Pediatrics',
    'Psychiatry',
    'Radiology',
    'Surgery',
    'Gynecology',
  ];

  const fetchDoctors = React.useCallback(async () => {
    try {
      setLoading(true);
      let response;
      if (searchTerm || specializationFilter) {
        response = await doctorService.searchDoctors(searchTerm, specializationFilter);
      } else {
        response = await doctorService.getDoctors();
      }

      // Handle pagination if response has pagination data
      if (response.results) {
        setDoctors(response.results);
        setTotalPages(Math.ceil(response.count / 10)); // Assuming page size of 10
      } else {
        setDoctors(Array.isArray(response) ? response : []);
        setTotalPages(1);
      }
    } catch (error) {
      setError('Failed to fetch doctors');
      console.error('Error fetching doctors:', error);
    } finally {
      setLoading(false);
    }
  }, [searchTerm, specializationFilter]);

  useEffect(() => {
    fetchDoctors();
  }, [page, fetchDoctors]);

  const handleSearchChange = (e) => {
    setSearchTerm(e.target.value);
    setPage(1);
  };

  const handleSpecializationChange = (e) => {
    setSpecializationFilter(e.target.value);
    setPage(1);
  };

  const handleDeleteClick = (doctor) => {
    setDoctorToDelete(doctor);
    setDeleteDialogOpen(true);
  };

  const handleDeleteConfirm = async () => {
    try {
      await doctorService.deleteDoctor(doctorToDelete.id);
      setDoctors(doctors.filter(d => d.id !== doctorToDelete.id));
      setDeleteDialogOpen(false);
      setDoctorToDelete(null);
    } catch (error) {
      setError('Failed to delete doctor');
      console.error('Error deleting doctor:', error);
    }
  };

  const handleDeleteCancel = () => {
    setDeleteDialogOpen(false);
    setDoctorToDelete(null);
  };

  const handlePageChange = (event, value) => {
    setPage(value);
  };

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
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
        <Typography variant="h4" component="h1">
          Doctors
        </Typography>
        <Button
          variant="contained"
          startIcon={<Add />}
          onClick={() => navigate('/doctors/new')}
        >
          Add Doctor
        </Button>
      </Box>

      {error && (
        <Alert severity="error" sx={{ mb: 2 }}>
          {error}
        </Alert>
      )}

      <Box sx={{ display: 'flex', gap: 2, mb: 3 }}>
        <TextField
          fullWidth
          variant="outlined"
          placeholder="Search doctors by name or email..."
          value={searchTerm}
          onChange={handleSearchChange}
          InputProps={{
            startAdornment: (
              <InputAdornment position="start">
                <Search />
              </InputAdornment>
            ),
          }}
        />
        <FormControl sx={{ minWidth: 200 }}>
          <InputLabel>Specialization</InputLabel>
          <Select
            value={specializationFilter}
            onChange={handleSpecializationChange}
            label="Specialization"
          >
            <MenuItem value="">All Specializations</MenuItem>
            {specializations.map((spec) => (
              <MenuItem key={spec} value={spec}>
                {spec}
              </MenuItem>
            ))}
          </Select>
        </FormControl>
      </Box>

      {doctors.length === 0 ? (
        <Box sx={{ textAlign: 'center', mt: 4 }}>
          <LocalHospital sx={{ fontSize: 64, color: 'grey.400', mb: 2 }} />
          <Typography variant="h6" color="text.secondary">
            No doctors found
          </Typography>
          <Button
            variant="contained"
            onClick={() => navigate('/doctors/new')}
            sx={{ mt: 2 }}
          >
            Add Your First Doctor
          </Button>
        </Box>
      ) : (
        <>
          <Grid container spacing={3}>
            {doctors.map((doctor) => (
              <Grid item xs={12} sm={6} md={4} key={doctor.id}>
                <Card sx={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
                  <CardContent sx={{ flexGrow: 1 }}>
                    <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                      <LocalHospital sx={{ mr: 1, color: 'primary.main' }} />
                      <Typography variant="h6" component="div">
                        Dr. {doctor.first_name} {doctor.last_name}
                      </Typography>
                    </Box>

                    <Box sx={{ mb: 1 }}>
                      <Typography variant="body2" color="text.secondary">
                        <Email sx={{ fontSize: 16, mr: 1, verticalAlign: 'middle' }} />
                        {doctor.email}
                      </Typography>
                    </Box>

                    <Box sx={{ mb: 1 }}>
                      <Typography variant="body2" color="text.secondary">
                        <Phone sx={{ fontSize: 16, mr: 1, verticalAlign: 'middle' }} />
                        {doctor.phone_number}
                      </Typography>
                    </Box>

                    <Box sx={{ mb: 2 }}>
                      <Typography variant="body2" color="text.secondary">
                        <Work sx={{ fontSize: 16, mr: 1, verticalAlign: 'middle' }} />
                        {doctor.specialization}
                      </Typography>
                    </Box>

                    <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1 }}>
                      <Chip
                        label={doctor.license_number}
                        size="small"
                        color="primary"
                        variant="outlined"
                      />
                      <Chip
                        label={doctor.is_available ? 'Available' : 'Unavailable'}
                        size="small"
                        color={doctor.is_available ? 'success' : 'error'}
                      />
                    </Box>
                  </CardContent>
                  <CardActions>
                    <Button
                      size="small"
                      onClick={() => navigate(`/doctors/${doctor.id}/edit`)}
                      startIcon={<Edit />}
                    >
                      Edit
                    </Button>
                    <Button
                      size="small"
                      color="error"
                      onClick={() => handleDeleteClick(doctor)}
                      startIcon={<Delete />}
                    >
                      Delete
                    </Button>
                  </CardActions>
                </Card>
              </Grid>
            ))}
          </Grid>

          {totalPages > 1 && (
            <Box sx={{ display: 'flex', justifyContent: 'center', mt: 4 }}>
              <Pagination
                count={totalPages}
                page={page}
                onChange={handlePageChange}
                color="primary"
              />
            </Box>
          )}
        </>
      )}

      <Dialog open={deleteDialogOpen} onClose={handleDeleteCancel}>
        <DialogTitle>Delete Doctor</DialogTitle>
        <DialogContent>
          <Typography>
            Are you sure you want to delete Dr. {doctorToDelete?.first_name} {doctorToDelete?.last_name}?
            This action cannot be undone.
          </Typography>
        </DialogContent>
        <DialogActions>
          <Button onClick={handleDeleteCancel}>Cancel</Button>
          <Button onClick={handleDeleteConfirm} color="error" variant="contained">
            Delete
          </Button>
        </DialogActions>
      </Dialog>
    </Container>
  );
};

export default DoctorList;
