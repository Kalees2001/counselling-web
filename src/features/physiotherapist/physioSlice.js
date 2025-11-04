import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import physioService from '../../api/services/physioService';

export const fetchPhysios = createAsyncThunk(
  'physio/fetchAll',
  async (_, { rejectWithValue }) => {
    try {
      return await physioService.getAllPhysios();
    } catch (error) {
      return rejectWithValue(error.response.data);
    }
  }
);

export const fetchPhysioSchedule = createAsyncThunk(
  'physio/fetchSchedule',
  async (id, { rejectWithValue }) => {
    try {
      return await physioService.getPhysioSchedule(id);
    } catch (error) {
      return rejectWithValue(error.response.data);
    }
  }
);

const physioSlice = createSlice({
  name: 'physio',
  initialState: {
    physios: [],
    currentPhysio: null,
    schedule: null,
    loading: false,
    error: null,
  },
  reducers: {
    setCurrentPhysio: (state, action) => {
      state.currentPhysio = action.payload;
    },
    clearPhysioError: (state) => {
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchPhysios.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchPhysios.fulfilled, (state, action) => {
        state.loading = false;
        state.physios = action.payload;
      })
      .addCase(fetchPhysios.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      .addCase(fetchPhysioSchedule.fulfilled, (state, action) => {
        state.schedule = action.payload;
      });
  },
});

export const { setCurrentPhysio, clearPhysioError } = physioSlice.actions;
export default physioSlice.reducer;