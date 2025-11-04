import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Grid, Paper, Typography, Box } from '@mui/material';
import { fetchSystemStats, fetchAllUsers, fetchBookingReports } from '../../features/admin/adminSlice';
import StatsCard from '../../components/admin/StatsCard';
import UsersList from '../../components/admin/UsersList';
import BookingReports from '../../components/admin/BookingReports';

const AdminDashboard = () => {
  const dispatch = useDispatch();
  const { systemStats, users, bookingReports, loading } = useSelector((state) => state.admin);

  useEffect(() => {
    dispatch(fetchSystemStats());
    dispatch(fetchAllUsers());
    dispatch(fetchBookingReports());
  }, [dispatch]);

  return (
    <Box sx={{ p: 3 }}>
      <Typography variant="h4" gutterBottom>
        Admin Dashboard
      </Typography>
      
      <Grid container spacing={3}>
        <Grid item xs={12} md={4}>
          <StatsCard title="Total Users" value={systemStats?.totalUsers || 0} />
        </Grid>
        <Grid item xs={12} md={4}>
          <StatsCard title="Total Bookings" value={systemStats?.totalBookings || 0} />
        </Grid>
        <Grid item xs={12} md={4}>
          <StatsCard title="Active Physios" value={systemStats?.activePhysios || 0} />
        </Grid>
        
        <Grid item xs={12} md={6}>
          <Paper sx={{ p: 2 }}>
            <UsersList users={users} loading={loading} />
          </Paper>
        </Grid>
        
        <Grid item xs={12} md={6}>
          <Paper sx={{ p: 2 }}>
            <BookingReports reports={bookingReports} loading={loading} />
          </Paper>
        </Grid>
      </Grid>
    </Box>
  );
};

export default AdminDashboard;