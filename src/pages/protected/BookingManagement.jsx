import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Box, Typography, Paper, Grid } from '@mui/material';
import BookingList from '../../components/booking/BookingList';
import BookingDetails from '../../components/booking/BookingDetails';
import BookingHistory from '../../components/booking/BookingHistory';
import { fetchBookings } from '../../features/booking/bookingSlice';

const BookingManagement = () => {
  const dispatch = useDispatch();
  const { bookings, loading } = useSelector((state) => state.booking);
  const [selectedBooking, setSelectedBooking] = useState(null);
  const [detailsOpen, setDetailsOpen] = useState(false);

  useEffect(() => {
    dispatch(fetchBookings());
  }, [dispatch]);

  const handleViewDetails = (bookingId) => {
    const booking = bookings.find(b => b.id === bookingId);
    setSelectedBooking(booking);
    setDetailsOpen(true);
  };

  const handleCancel = (bookingId) => {
   
  };

  return (
    <Box sx={{ p: 3 }}>
      <Typography variant="h4" gutterBottom>
        Booking Management
      </Typography>
      
      <Grid container spacing={3}>
        <Grid item xs={12}>
          <Paper sx={{ p: 2 }}>
            <BookingList
              bookings={bookings}
              loading={loading}
              onViewDetails={handleViewDetails}
              onCancel={handleCancel}
            />
          </Paper>
        </Grid>

        {selectedBooking && (
          <Grid item xs={12}>
            <BookingHistory history={selectedBooking.history || []} />
          </Grid>
        )}
      </Grid>

      <BookingDetails
        booking={selectedBooking}
        open={detailsOpen}
        onClose={() => setDetailsOpen(false)}
      />
    </Box>
  );
};

export default BookingManagement;