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
import { patientService } from '../services/patientService';

const PatientForm = () => {
  const [formData, setFormData] = useState({
    first_name: '',
    last_name: '',
    email: '',
    phone_number: '',
    date_of_birth: '',
    gender: '',
    address: '',
    emergency_contact_name: '',
    emergency_contact_phone: '',
    medical_history: '',
    allergies: '',
    current_medications: '',
    blood_type: '',
    height: '',
    weight: '',
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [isEdit, setIsEdit] = useState(false);
  const navigate = useNavigate();
  const { id } = useParams();

  useEffect(() => {
    if (id) {
      setIsEdit(true);
      fetchPatient(id);
    }
  }, [id]);

  const fetchPatient = async (patientId) => {
    try {
      setLoading(true);
      const patient = await patientService.getPatient(patientId);
      setFormData({
        first_name: patient.first_name || '',
        last_name: patient.last_name || '',
        email: patient.email || '',
        phone_number: patient.phone_number || '',
        date_of_birth: patient.date_of_birth || '',
        gender: patient.gender || '',
        address: patient.address || '',
        emergency_contact_name: patient.emergency_contact_name || '',
        emergency_contact_phone: patient.emergency_contact_phone || '',
        medical_history: patient.medical_history || '',
        allergies: patient.allergies || '',
        current_medications: patient.current_medications || '',
        blood_type: patient.blood_type || '',
        height: patient.height || '',
        weight: patient.weight || '',
      });
    } catch (error) {
      setError('Failed to fetch patient details');
      console.error('Error fetching patient:', error);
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
        await patientService.updatePatient(id, formData);
      } else {
        await patientService.createPatient(formData);
      }
      navigate('/patients');
    } catch (error) {
      setError(error.response?.data?.error || 'Failed to save patient');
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
          {isEdit ? 'Edit Patient' : 'Add New Patient'}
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
              <TextField
                required
                fullWidth
                label="Date of Birth"
                name="date_of_birth"
                type="date"
                InputLabelProps={{ shrink: true }}
                value={formData.date_of_birth}
                onChange={handleChange}
                className="form-field"
                sx={{ '& .MuiInputLabel-root': { fontWeight: 700 } }}
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <FormControl fullWidth required className="form-field">
                <InputLabel sx={{ fontWeight: 700 }}>Gender</InputLabel>
                <Select
                  name="gender"
                  value={formData.gender}
                  onChange={handleChange}
                  label="Gender"
                >
                  <MenuItem value="Male">Male</MenuItem>
                  <MenuItem value="Female">Female</MenuItem>
                  <MenuItem value="Other">Other</MenuItem>
                </Select>
              </FormControl>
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
            <Grid item xs={12} sm={6}>
              <TextField
                fullWidth
                label="Emergency Contact Name"
                name="emergency_contact_name"
                value={formData.emergency_contact_name}
                onChange={handleChange}
                className="form-field"
                sx={{ '& .MuiInputLabel-root': { fontWeight: 700 } }}
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField
                fullWidth
                label="Emergency Contact Phone"
                name="emergency_contact_phone"
                value={formData.emergency_contact_phone}
                onChange={handleChange}
                className="form-field"
                sx={{ '& .MuiInputLabel-root': { fontWeight: 700 } }}
              />
            </Grid>
            <Grid item xs={12} sm={4}>
              <TextField
                fullWidth
                label="Blood Type"
                name="blood_type"
                value={formData.blood_type}
                onChange={handleChange}
                className="form-field"
                sx={{ '& .MuiInputLabel-root': { fontWeight: 700 } }}
              />
            </Grid>
            <Grid item xs={12} sm={4}>
              <TextField
                fullWidth
                label="Height (cm)"
                name="height"
                type="number"
                value={formData.height}
                onChange={handleChange}
                className="form-field"
                sx={{ '& .MuiInputLabel-root': { fontWeight: 700 } }}
              />
            </Grid>
            <Grid item xs={12} sm={4}>
              <TextField
                fullWidth
                label="Weight (kg)"
                name="weight"
                type="number"
                value={formData.weight}
                onChange={handleChange}
                className="form-field"
                sx={{ '& .MuiInputLabel-root': { fontWeight: 700 } }}
              />
            </Grid>
            <Grid item xs={12}>
              <TextField
                fullWidth
                label="Medical History"
                name="medical_history"
                multiline
                rows={3}
                value={formData.medical_history}
                onChange={handleChange}
                className="form-field"
                sx={{ '& .MuiInputLabel-root': { fontWeight: 700 } }}
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField
                fullWidth
                label="Allergies"
                name="allergies"
                multiline
                rows={2}
                value={formData.allergies}
                onChange={handleChange}
                className="form-field"
                sx={{ '& .MuiInputLabel-root': { fontWeight: 700 } }}
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField
                fullWidth
                label="Current Medications"
                name="current_medications"
                multiline
                rows={2}
                value={formData.current_medications}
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
              {loading ? <CircularProgress size={24} /> : (isEdit ? 'Update Patient' : 'Add Patient')}
            </Button>
            <Button
              variant="outlined"
              onClick={() => navigate('/patients')}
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

export default PatientForm;
