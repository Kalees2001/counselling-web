import apiService from '../apiService';

const physioService = {
  getAllPhysios: async () => {
    const response = await apiService.get('/physiotherapists');
    return response.data;
  },

  getPhysioById: async (id) => {
    const response = await apiService.get(`/physiotherapists/${id}`);
    return response.data;
  },

  updatePhysioProfile: async (id, profileData) => {
    const response = await apiService.put(`/physiotherapists/${id}`, profileData);
    return response.data;
  },

  getPhysioSchedule: async (id) => {
    const response = await apiService.get(`/physiotherapists/${id}/schedule`);
    return response.data;
  },

  updatePhysioSchedule: async (id, scheduleData) => {
    const response = await apiService.put(`/physiotherapists/${id}/schedule`, scheduleData);
    return response.data;
  }
};

export default physioService;