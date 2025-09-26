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
  Autocomplete,
} from '@mui/material';
import { useNavigate, useParams } from 'react-router-dom';
import { mappingService } from '../services/mappingService';
import { patientService } from '../services/patientService';
import { doctorService } from '../services/doctorService';

const MappingForm = () => {
  const [formData, setFormData] = useState({
    patient_id: '',
    doctor_id: '',
    relationship_type: '',
    notes: '',
    priority_level: 'Medium',
  });
  const [patients, setPatients] = useState([]);
  const [doctors, setDoctors] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [isEdit, setIsEdit] = useState(false);
  const navigate = useNavigate();
  const { id } = useParams();

  const relationshipTypes = [
    'Primary Care',
    'Specialist',
    'Emergency Contact',
    'Referral',
    'Consultation',
  ];

  const priorityLevels = ['Low', 'Medium', 'High', 'Urgent'];

  useEffect(() => {
    fetchPatientsAndDoctors();
    if (id) {
      setIsEdit(true);
      fetchMapping(id);
    }
  }, [id]);

  const fetchPatientsAndDoctors = async () => {
    try {
      const [patientsRes, doctorsRes] = await Promise.all([
        patientService.getPatients(),
        doctorService.getDoctors(),
      ]);

      setPatients(Array.isArray(patientsRes) ? patientsRes : patientsRes.results || []);
      setDoctors(Array.isArray(doctorsRes) ? doctorsRes : doctorsRes.results || []);
    } catch (error) {
      setError('Failed to fetch patients and doctors');
      console.error('Error fetching data:', error);
    }
  };

  const fetchMapping = async (mappingId) => {
    try {
      setLoading(true);
      const mapping = await mappingService.getMapping(mappingId);
      setFormData({
        patient_id: mapping.patient_id || '',
        doctor_id: mapping.doctor_id || '',
        relationship_type: mapping.relationship_type || '',
        notes: mapping.notes || '',
        priority_level: mapping.priority_level || 'Medium',
      });
    } catch (error) {
      setError('Failed to fetch mapping details');
      console.error('Error fetching mapping:', error);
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

  const handlePatientChange = (event, newValue) => {
    setFormData({
      ...formData,
      patient_id: newValue ? newValue.id : '',
    });
  };

  const handleDoctorChange = (event, newValue) => {
    setFormData({
      ...formData,
      doctor_id: newValue ? newValue.id : '',
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      if (isEdit) {
        await mappingService.updateMapping(id, formData);
      } else {
        await mappingService.createMapping(formData);
      }
      navigate('/mappings');
    } catch (error) {
      setError(error.response?.data?.error || 'Failed to save mapping');
    } finally {
      setLoading(false);
    }
  };

  const selectedPatient = patients.find(p => p.id === formData.patient_id);
  const selectedDoctor = doctors.find(d => d.id === formData.doctor_id);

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
          {isEdit ? 'Edit Mapping' : 'Create New Mapping'}
        </Typography>

        {error && (
          <Alert severity="error" sx={{ mb: 2, fontWeight: 500 }}>
            {error}
          </Alert>
        )}

        <Box component="form" onSubmit={handleSubmit}>
          <Grid container spacing={3}>
            <Grid item xs={12}>
              <Autocomplete
                fullWidth
                options={patients}
                getOptionLabel={(option) => `${option.first_name} ${option.last_name} (${option.email})`}
                value={selectedPatient || null}
                onChange={handlePatientChange}
                renderInput={(params) => (
                  <TextField
                    {...params}
                    required
                    label="Select Patient"
                    placeholder="Search for a patient..."
                    className="form-field"
                    sx={{ '& .MuiInputLabel-root': { fontWeight: 700 } }}
                  />
                )}
              />
            </Grid>

            <Grid item xs={12}>
              <Autocomplete
                fullWidth
                options={doctors}
                getOptionLabel={(option) => `Dr. ${option.first_name} ${option.last_name} - ${option.specialization}`}
                value={selectedDoctor || null}
                onChange={handleDoctorChange}
                renderInput={(params) => (
                  <TextField
                    {...params}
                    required
                    label="Select Doctor"
                    placeholder="Search for a doctor..."
                    className="form-field"
                    sx={{ '& .MuiInputLabel-root': { fontWeight: 700 } }}
                  />
                )}
              />
            </Grid>

            <Grid item xs={12} sm={6}>
              <FormControl fullWidth required className="form-field">
                <InputLabel sx={{ fontWeight: 700 }}>Relationship Type</InputLabel>
                <Select
                  name="relationship_type"
                  value={formData.relationship_type}
                  onChange={handleChange}
                  label="Relationship Type"
                >
                  {relationshipTypes.map((type) => (
                    <MenuItem key={type} value={type}>
                      {type}
                    </MenuItem>
                  ))}
                </Select>
              </FormControl>
            </Grid>

            <Grid item xs={12} sm={6}>
              <FormControl fullWidth required className="form-field">
                <InputLabel sx={{ fontWeight: 700 }}>Priority Level</InputLabel>
                <Select
                  name="priority_level"
                  value={formData.priority_level}
                  onChange={handleChange}
                  label="Priority Level"
                >
                  {priorityLevels.map((level) => (
                    <MenuItem key={level} value={level}>
                      {level}
                    </MenuItem>
                  ))}
                </Select>
              </FormControl>
            </Grid>

            <Grid item xs={12}>
              <TextField
                fullWidth
                label="Notes"
                name="notes"
                multiline
                rows={4}
                value={formData.notes}
                onChange={handleChange}
                placeholder="Add any additional notes about this mapping..."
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
              {loading ? <CircularProgress size={24} /> : (isEdit ? 'Update Mapping' : 'Create Mapping')}
            </Button>
            <Button
              variant="outlined"
              onClick={() => navigate('/mappings')}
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

export default MappingForm;
