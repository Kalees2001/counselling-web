import { combineReducers } from '@reduxjs/toolkit';
import authReducer from '../features/auth/authSlice';
import bookingReducer from '../features/booking/bookingSlice';
import physioReducer from '../features/physiotherapist/physioSlice';
import adminReducer from '../features/admin/adminSlice';
import userReducer from '../features/user/userSlice';

const rootReducer = combineReducers({
  auth: authReducer,
  booking: bookingReducer,
  physio: physioReducer,
  admin: adminReducer,
  user: userReducer,
});

export default rootReducer;