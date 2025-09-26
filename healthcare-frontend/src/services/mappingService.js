import api from './api';

export const mappingService = {
  async getMappings() {
    const response = await api.get('/mappings/');
    return response.data;
  },

  async getMapping(id) {
    const response = await api.get(`/mappings/${id}/`);
    return response.data;
  },

  async createMapping(mappingData) {
    const response = await api.post('/mappings/', mappingData);
    return response.data;
  },

  async updateMapping(id, mappingData) {
    const response = await api.put(`/mappings/${id}/`, mappingData);
    return response.data;
  },

  async deleteMapping(id) {
    const response = await api.delete(`/mappings/${id}/`);
    return response.data;
  },

  async getPatientMappings(patientId) {
    const response = await api.get(`/mappings/patient/${patientId}/`);
    return response.data;
  },

  async getDoctorMappings(doctorId) {
    const response = await api.get(`/mappings/doctor/${doctorId}/`);
    return response.data;
  },
};
