import api from './api';

export const doctorService = {
  async getDoctors() {
    const response = await api.get('/doctors/');
    return response.data;
  },

  async getDoctor(id) {
    const response = await api.get(`/doctors/${id}/`);
    return response.data;
  },

  async createDoctor(doctorData) {
    const response = await api.post('/doctors/', doctorData);
    return response.data;
  },

  async updateDoctor(id, doctorData) {
    const response = await api.put(`/doctors/${id}/`, doctorData);
    return response.data;
  },

  async deleteDoctor(id) {
    const response = await api.delete(`/doctors/${id}/`);
    return response.data;
  },

  async searchDoctors(searchTerm, specialization = null) {
    let url = `/doctors/search/?search=${searchTerm}`;
    if (specialization) {
      url += `&specialization=${specialization}`;
    }
    const response = await api.get(url);
    return response.data;
  },

  async getDoctorsBySpecialization(specialization) {
    const response = await api.get(`/doctors/specialization/${specialization}/`);
    return response.data;
  },
};
