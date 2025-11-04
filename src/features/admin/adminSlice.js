import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import adminService from '../../api/services/adminService';

export const fetchAllUsers = createAsyncThunk(
  'admin/fetchUsers',
  async (_, { rejectWithValue }) => {
    try {
      return await adminService.getAllUsers();
    } catch (error) {
      return rejectWithValue(error.response.data);
    }
  }
);

export const fetchSystemStats = createAsyncThunk(
  'admin/fetchStats',
  async (_, { rejectWithValue }) => {
    try {
      return await adminService.getSystemStats();
    } catch (error) {
      return rejectWithValue(error.response.data);
    }
  }
);

export const fetchBookingReports = createAsyncThunk(
  'admin/fetchReports',
  async (filters, { rejectWithValue }) => {
    try {
      return await adminService.getBookingReports(filters);
    } catch (error) {
      return rejectWithValue(error.response.data);
    }
  }
);

const adminSlice = createSlice({
  name: 'admin',
  initialState: {
    users: [],
    systemStats: null,
    bookingReports: [],
    settings: null,
    loading: false,
    error: null,
  },
  reducers: {
    clearAdminError: (state) => {
      state.error = null;
    },
    updateSettings: (state, action) => {
      state.settings = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchAllUsers.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchAllUsers.fulfilled, (state, action) => {
        state.loading = false;
        state.users = action.payload;
      })
      .addCase(fetchAllUsers.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      .addCase(fetchSystemStats.fulfilled, (state, action) => {
        state.systemStats = action.payload;
      })
      .addCase(fetchBookingReports.fulfilled, (state, action) => {
        state.bookingReports = action.payload;
      });
  },
});

export const { clearAdminError, updateSettings } = adminSlice.actions;
export default adminSlice.reducer;