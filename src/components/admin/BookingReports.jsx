import React from 'react';
import {
  Typography,
  CircularProgress,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableRow,
} from '@mui/material';

const BookingReports = ({ reports, loading }) => {
  if (loading) {
    return <CircularProgress />;
  }

  return (
    <>
      <Typography variant="h6" gutterBottom>
        Booking Reports
      </Typography>
      <Table>
        <TableHead>
          <TableRow>
            <TableCell>Date</TableCell>
            <TableCell>Total Bookings</TableCell>
            <TableCell>Completed</TableCell>
            <TableCell>Cancelled</TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {reports.map((report) => (
            <TableRow key={report.date}>
              <TableCell>{report.date}</TableCell>
              <TableCell>{report.totalBookings}</TableCell>
              <TableCell>{report.completed}</TableCell>
              <TableCell>{report.cancelled}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </>
  );
};

export default BookingReports;