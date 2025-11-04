import apiService from '../apiService';

const bookingService = {
  createBooking: async (bookingData) => {
    const response = await apiService.post('/bookings', bookingData);
    return response.data;
  },

  getBookings: async (filters) => {
    const response = await apiService.get('/bookings', { params: filters });
    return response.data;
  },

  getBookingById: async (id) => {
    const response = await apiService.get(`/bookings/${id}`);
    return response.data;
  },

  updateBooking: async (id, bookingData) => {
    const response = await apiService.put(`/bookings/${id}`, bookingData);
    return response.data;
  },

  cancelBooking: async (id) => {
    const response = await apiService.delete(`/bookings/${id}`);
    return response.data;
  }
};

export default bookingService;