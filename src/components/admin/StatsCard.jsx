import React from 'react';
import { Paper, Typography, Box } from '@mui/material';

const StatsCard = ({ title, value }) => {
  return (
    <Paper sx={{ p: 2, height: '100%' }}>
      <Box sx={{ textAlign: 'center' }}>
        <Typography variant="h6" color="textSecondary">
          {title}
        </Typography>
        <Typography variant="h3">
          {value}
        </Typography>
      </Box>
    </Paper>
  );
};

export default StatsCard;