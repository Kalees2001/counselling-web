import React from 'react';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableRow,
  Button,
  Chip,
  CircularProgress,
} from '@mui/material';

const BookingList = ({ bookings, loading, onViewDetails, onCancel }) => {
  if (loading) return <CircularProgress />;

  return (
    <Table>
      <TableHead>
        <TableRow>
          <TableCell>Date & Time</TableCell>
          <TableCell>Patient</TableCell>
          <TableCell>Physiotherapist</TableCell>
          <TableCell>Status</TableCell>
          <TableCell>Actions</TableCell>
        </TableRow>
      </TableHead>
      <TableBody>
        {bookings.map((booking) => (
          <TableRow key={booking.id}>
            <TableCell>{new Date(booking.datetime).toLocaleString()}</TableCell>
            <TableCell>{booking.patientName}</TableCell>
            <TableCell>{booking.physioName}</TableCell>
            <TableCell>
              <Chip
                label={booking.status}
                color={
                  booking.status === 'CONFIRMED' ? 'success' :
                  booking.status === 'CANCELLED' ? 'error' : 'warning'
                }
              />
            </TableCell>
            <TableCell>
              <Button onClick={() => onViewDetails(booking.id)}>View</Button>
              {booking.status === 'CONFIRMED' && (
                <Button color="error" onClick={() => onCancel(booking.id)}>
                  Cancel
                </Button>
              )}
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
};

export default BookingList;