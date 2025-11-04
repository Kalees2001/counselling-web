import React from 'react';
import {
  Timeline,
  TimelineItem,
  TimelineSeparator,
  TimelineConnector,
  TimelineContent,
  TimelineDot,
} from '@mui/lab';
import { Paper, Typography } from '@mui/material';

const BookingHistory = ({ history }) => {
  return (
    <Paper sx={{ p: 2 }}>
      <Typography variant="h6" gutterBottom>
        Booking History
      </Typography>
      <Timeline>
        {history.map((event, index) => (
          <TimelineItem key={index}>
            <TimelineSeparator>
              <TimelineDot color={
                event.type === 'CREATED' ? 'primary' :
                event.type === 'CONFIRMED' ? 'success' :
                event.type === 'CANCELLED' ? 'error' : 'grey'
              } />
              {index < history.length - 1 && <TimelineConnector />}
            </TimelineSeparator>
            <TimelineContent>
              <Typography variant="subtitle2">
                {event.type}
              </Typography>
              <Typography variant="body2" color="textSecondary">
                {new Date(event.timestamp).toLocaleString()}
              </Typography>
              {event.notes && (
                <Typography variant="body2">
                  {event.notes}
                </Typography>
              )}
            </TimelineContent>
          </TimelineItem>
        ))}
      </Timeline>
    </Paper>
  );
};

export default BookingHistory;