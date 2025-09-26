import React, { useState, useEffect } from 'react';
import {
  Container,
  Paper,
  TextField,
  Button,
  Typography,
  Box,
  Alert,
  CircularProgress,
  Grid,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
} from '@mui/material';
import { useNavigate, useParams } from 'react-router-dom';
import { doctorService } from '../services/doctorService';

const DoctorForm = () => {
  const [formData, setFormData] = useState({
    first_name: '',
    last_name: '',
    email: '',
    phone_number: '',
    specialization: '',
    license_number: '',
    experience_years: '',
    consultation_fee: '',
    availability_start_time: '',
    availability_end_time: '',
    address: '',
    education: '',
    certifications: '',
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [isEdit, setIsEdit] = useState(false);
  const navigate = useNavigate();
  const { id } = useParams();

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

  useEffect(() => {
    if (id) {
      setIsEdit(true);
      fetchDoctor(id);
    }
  }, [id]);

  const fetchDoctor = async (doctorId) => {
    try {
      setLoading(true);
      const doctor = await doctorService.getDoctor(doctorId);
      setFormData({
        first_name: doctor.first_name || '',
        last_name: doctor.last_name || '',
        email: doctor.email || '',
        phone_number: doctor.phone_number || '',
        specialization: doctor.specialization || '',
        license_number: doctor.license_number || '',
        experience_years: doctor.experience_years || '',
        consultation_fee: doctor.consultation_fee || '',
        availability_start_time: doctor.availability_start_time || '',
        availability_end_time: doctor.availability_end_time || '',
        address: doctor.address || '',
        education: doctor.education || '',
        certifications: doctor.certifications || '',
      });
    } catch (error) {
      setError('Failed to fetch doctor details');
      console.error('Error fetching doctor:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      if (isEdit) {
        await doctorService.updateDoctor(id, formData);
      } else {
        await doctorService.createDoctor(formData);
      }
      navigate('/doctors');
    } catch (error) {
      setError(error.response?.data?.error || 'Failed to save doctor');
    } finally {
      setLoading(false);
    }
  };

  if (loading && isEdit) {
    return (
      <Container maxWidth="md" sx={{ mt: 4 }}>
        <Box sx={{ display: 'flex', justifyContent: 'center', mt: 4 }}>
          <CircularProgress />
        </Box>
      </Container>
    );
  }

  return (
    <Container maxWidth="md" sx={{ mt: 4, mb: 4 }}>
      <Paper elevation={3} sx={{ padding: 4, borderRadius: 3, transition: 'box-shadow 0.3s ease', '&:hover': { boxShadow: 6 } }} className="fade-in">
        <Typography variant="h4" component="h1" gutterBottom sx={{ fontWeight: 700 }}>
          {isEdit ? 'Edit Doctor' : 'Add New Doctor'}
        </Typography>

        {error && (
          <Alert severity="error" sx={{ mb: 2, fontWeight: 500 }}>
            {error}
          </Alert>
        )}

        <Box component="form" onSubmit={handleSubmit}>
          <Grid container spacing={3}>
            <Grid item xs={12} sm={6}>
              <TextField
                required
                fullWidth
                label="First Name"
                name="first_name"
                value={formData.first_name}
                onChange={handleChange}
                className="form-field"
                sx={{ '& .MuiInputLabel-root': { fontWeight: 700 } }}
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField
                required
                fullWidth
                label="Last Name"
                name="last_name"
                value={formData.last_name}
                onChange={handleChange}
                className="form-field"
                sx={{ '& .MuiInputLabel-root': { fontWeight: 700 } }}
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField
                required
                fullWidth
                label="Email"
                name="email"
                type="email"
                value={formData.email}
                onChange={handleChange}
                className="form-field"
                sx={{ '& .MuiInputLabel-root': { fontWeight: 700 } }}
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField
                required
                fullWidth
                label="Phone Number"
                name="phone_number"
                value={formData.phone_number}
                onChange={handleChange}
                className="form-field"
                sx={{ '& .MuiInputLabel-root': { fontWeight: 700 } }}
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <FormControl fullWidth required className="form-field">
                <InputLabel sx={{ fontWeight: 700 }}>Specialization</InputLabel>
                <Select
                  name="specialization"
                  value={formData.specialization}
                  onChange={handleChange}
                  label="Specialization"
                >
                  {specializations.map((spec) => (
                    <MenuItem key={spec} value={spec}>
                      {spec}
                    </MenuItem>
                  ))}
                </Select>
              </FormControl>
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField
                required
                fullWidth
                label="License Number"
                name="license_number"
                value={formData.license_number}
                onChange={handleChange}
                className="form-field"
                sx={{ '& .MuiInputLabel-root': { fontWeight: 700 } }}
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField
                required
                fullWidth
                label="Experience (Years)"
                name="experience_years"
                type="number"
                value={formData.experience_years}
                onChange={handleChange}
                className="form-field"
                sx={{ '& .MuiInputLabel-root': { fontWeight: 700 } }}
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField
                required
                fullWidth
                label="Consultation Fee"
                name="consultation_fee"
                type="number"
                value={formData.consultation_fee}
                onChange={handleChange}
                className="form-field"
                sx={{ '& .MuiInputLabel-root': { fontWeight: 700 } }}
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField
                required
                fullWidth
                label="Availability Start Time"
                name="availability_start_time"
                type="time"
                InputLabelProps={{ shrink: true }}
                value={formData.availability_start_time}
                onChange={handleChange}
                className="form-field"
                sx={{ '& .MuiInputLabel-root': { fontWeight: 700 } }}
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField
                required
                fullWidth
                label="Availability End Time"
                name="availability_end_time"
                type="time"
                InputLabelProps={{ shrink: true }}
                value={formData.availability_end_time}
                onChange={handleChange}
                className="form-field"
                sx={{ '& .MuiInputLabel-root': { fontWeight: 700 } }}
              />
            </Grid>
            <Grid item xs={12}>
              <TextField
                fullWidth
                label="Address"
                name="address"
                multiline
                rows={2}
                value={formData.address}
                onChange={handleChange}
                className="form-field"
                sx={{ '& .MuiInputLabel-root': { fontWeight: 700 } }}
              />
            </Grid>
            <Grid item xs={12}>
              <TextField
                fullWidth
                label="Education"
                name="education"
                multiline
                rows={2}
                value={formData.education}
                onChange={handleChange}
                className="form-field"
                sx={{ '& .MuiInputLabel-root': { fontWeight: 700 } }}
              />
            </Grid>
            <Grid item xs={12}>
              <TextField
                fullWidth
                label="Certifications"
                name="certifications"
                multiline
                rows={2}
                value={formData.certifications}
                onChange={handleChange}
                className="form-field"
                sx={{ '& .MuiInputLabel-root': { fontWeight: 700 } }}
              />
            </Grid>
          </Grid>

          <Box sx={{ mt: 3, display: 'flex', gap: 2 }}>
            <Button
              type="submit"
              variant="contained"
              disabled={loading}
              sx={{ flex: 1, fontWeight: 700, transition: 'transform 0.3s ease', '&:hover': { transform: 'translateY(-2px)' } }}
            >
              {loading ? <CircularProgress size={24} /> : (isEdit ? 'Update Doctor' : 'Add Doctor')}
            </Button>
            <Button
              variant="outlined"
              onClick={() => navigate('/doctors')}
              sx={{ flex: 1, fontWeight: 700, transition: 'transform 0.3s ease', '&:hover': { transform: 'translateY(-2px)' } }}
            >
              Cancel
            </Button>
          </Box>
        </Box>
      </Paper>
    </Container>
  );
};

export default DoctorForm;
