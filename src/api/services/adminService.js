import apiService from '../apiService';

const adminService = {
  getAllUsers: async () => {
    const response = await apiService.get('/admin/users');
    return response.data;
  },

  getSystemStats: async () => {
    const response = await apiService.get('/admin/stats');
    return response.data;
  },

  managePhysio: async (physioId, action) => {
    const response = await apiService.post(`/admin/physio/${physioId}/${action}`);
    return response.data;
  },

  getBookingReports: async (filters) => {
    const response = await apiService.get('/admin/reports/bookings', { params: filters });
    return response.data;
  },

  updateSystemSettings: async (settings) => {
    const response = await apiService.put('/admin/settings', settings);
    return response.data;
  }
};

export default adminService;