import apiService from '../apiService';

const userService = {
  getUserProfile: async () => {
    const response = await apiService.get('/users/profile');
    return response.data;
  },

  updateUserProfile: async (profileData) => {
    const response = await apiService.put('/users/profile', profileData);
    return response.data;
  },

  getUserBookings: async () => {
    const response = await apiService.get('/users/bookings');
    return response.data;
  },

  changePassword: async (passwordData) => {
    const response = await apiService.post('/users/change-password', passwordData);
    return response.data;
  }
};

export default userService;