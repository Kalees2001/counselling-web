import React from 'react';
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  Typography,
  Grid,
  Chip,
} from '@mui/material';

const BookingDetails = ({ booking, open, onClose }) => {
  if (!booking) return null;

  return (
    <Dialog open={open} onClose={onClose} maxWidth="md" fullWidth>
      <DialogTitle>Booking Details</DialogTitle>
      <DialogContent>
        <Grid container spacing={2}>
          <Grid item xs={12}>
            <Typography variant="subtitle1">Appointment Date & Time</Typography>
            <Typography>{new Date(booking.datetime).toLocaleString()}</Typography>
          </Grid>
          
          <Grid item xs={6}>
            <Typography variant="subtitle1">Patient</Typography>
            <Typography>{booking.patientName}</Typography>
          </Grid>
          
          <Grid item xs={6}>
            <Typography variant="subtitle1">Physiotherapist</Typography>
            <Typography>{booking.physioName}</Typography>
          </Grid>
          
          <Grid item xs={12}>
            <Typography variant="subtitle1">Status</Typography>
            <Chip
              label={booking.status}
              color={
                booking.status === 'CONFIRMED' ? 'success' :
                booking.status === 'CANCELLED' ? 'error' : 'warning'
              }
            />
          </Grid>
          
          <Grid item xs={12}>
            <Typography variant="subtitle1">Notes</Typography>
            <Typography>{booking.notes}</Typography>
          </Grid>
        </Grid>
      </DialogContent>
      <DialogActions>
        <Button onClick={onClose}>Close</Button>
      </DialogActions>
    </Dialog>
  );
};

export default BookingDetails;