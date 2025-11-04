import apiService from '../apiService';

const authService = {
  login: async (credentials) => {
    const response = await apiService.post('/auth/login', credentials);
    return response.data;
  },

  register: async (userData) => {
    const response = await apiService.post('/auth/register', userData);
    return response.data;
  },

  logout: () => {
    localStorage.removeItem('token');
  },

  getCurrentUser: async () => {
    const response = await apiService.get('/auth/me');
    return response.data;
  },
};

export default authService;