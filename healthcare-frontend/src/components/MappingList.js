import React, { useState, useEffect } from 'react';
import {
  Container,
  Typography,
  Box,
  Button,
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
} from '@mui/material';
import {
  Add,
  Edit,
  Delete,
  Person,
  LocalHospital,
  CalendarToday,
  CheckCircle,
  Cancel,
} from '@mui/icons-material';
import { useNavigate } from 'react-router-dom';
import { mappingService } from '../services/mappingService';

const MappingList = () => {
  const [mappings, setMappings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [mappingToDelete, setMappingToDelete] = useState(null);
  const [error, setError] = useState('');
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const navigate = useNavigate();

  useEffect(() => {
    fetchMappings();
  }, [page]);

  const fetchMappings = async () => {
    try {
      setLoading(true);
      const response = await mappingService.getMappings();

      // Handle pagination if response has pagination data
      if (response.results) {
        setMappings(response.results);
        setTotalPages(Math.ceil(response.count / 10)); // Assuming page size of 10
      } else {
        setMappings(Array.isArray(response) ? response : []);
        setTotalPages(1);
      }
    } catch (error) {
      setError('Failed to fetch mappings');
      console.error('Error fetching mappings:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteClick = (mapping) => {
    setMappingToDelete(mapping);
    setDeleteDialogOpen(true);
  };

  const handleDeleteConfirm = async () => {
    try {
      await mappingService.deleteMapping(mappingToDelete.id);
      setMappings(mappings.filter(m => m.id !== mappingToDelete.id));
      setDeleteDialogOpen(false);
      setMappingToDelete(null);
    } catch (error) {
      setError('Failed to delete mapping');
      console.error('Error deleting mapping:', error);
    }
  };

  const handleDeleteCancel = () => {
    setDeleteDialogOpen(false);
    setMappingToDelete(null);
  };

  const handlePageChange = (event, value) => {
    setPage(value);
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString();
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
          Patient-Doctor Mappings
        </Typography>
        <Button
          variant="contained"
          startIcon={<Add />}
          onClick={() => navigate('/mappings/new')}
        >
          Create Mapping
        </Button>
      </Box>

      {error && (
        <Alert severity="error" sx={{ mb: 2 }}>
          {error}
        </Alert>
      )}

      {mappings.length === 0 ? (
        <Box sx={{ textAlign: 'center', mt: 4 }}>
          <Person sx={{ fontSize: 64, color: 'grey.400', mb: 2 }} />
          <Typography variant="h6" color="text.secondary">
            No mappings found
          </Typography>
          <Button
            variant="contained"
            onClick={() => navigate('/mappings/new')}
            sx={{ mt: 2 }}
          >
            Create Your First Mapping
          </Button>
        </Box>
      ) : (
        <>
          <Grid container spacing={3}>
            {mappings.map((mapping) => (
              <Grid item xs={12} sm={6} md={4} key={mapping.id}>
                <Card sx={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
                  <CardContent sx={{ flexGrow: 1 }}>
                    <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                      <Person sx={{ mr: 1, color: 'primary.main' }} />
                      <Typography variant="h6" component="div">
                        {mapping.patient_name}
                      </Typography>
                    </Box>

                    <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
                      <LocalHospital sx={{ mr: 1, color: 'secondary.main' }} />
                      <Typography variant="body2" color="text.secondary">
                        Dr. {mapping.doctor_name}
                      </Typography>
                    </Box>

                    <Box sx={{ mb: 1 }}>
                      <Typography variant="body2" color="text.secondary">
                        <CalendarToday sx={{ fontSize: 16, mr: 1, verticalAlign: 'middle' }} />
                        Created: {formatDate(mapping.created_at)}
                      </Typography>
                    </Box>

                    <Box sx={{ mb: 2 }}>
                      <Typography variant="body2" color="text.secondary">
                        Assigned by: {mapping.assigned_by_name}
                      </Typography>
                    </Box>

                    <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1 }}>
                      <Chip
                        icon={mapping.is_active ? <CheckCircle /> : <Cancel />}
                        label={mapping.is_active ? 'Active' : 'Inactive'}
                        size="small"
                        color={mapping.is_active ? 'success' : 'error'}
                      />
                      <Chip
                        label={mapping.relationship_type}
                        size="small"
                        color="primary"
                        variant="outlined"
                      />
                    </Box>
                  </CardContent>
                  <CardActions>
                    <Button
                      size="small"
                      onClick={() => navigate(`/mappings/${mapping.id}/edit`)}
                      startIcon={<Edit />}
                    >
                      Edit
                    </Button>
                    <Button
                      size="small"
                      color="error"
                      onClick={() => handleDeleteClick(mapping)}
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
        <DialogTitle>Delete Mapping</DialogTitle>
        <DialogContent>
          <Typography>
            Are you sure you want to delete the mapping between {mappingToDelete?.patient_name} and Dr. {mappingToDelete?.doctor_name}?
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

export default MappingList;
