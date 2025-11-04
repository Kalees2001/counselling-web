import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import {
  Box,
  Button,
  Container,
  Typography,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableRow,
  IconButton,
} from '@mui/material';
import { Edit, Delete } from '@mui/icons-material';
import { fetchPhysios,  } from '../../features/physiotherapist/physioSlice';

const PhysioRegistration = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { physios, loading } = useSelector((state) => state.physio);

  useEffect(() => {
    dispatch(fetchPhysios());
  }, [dispatch]);

  const handleEdit = (id) => {
    navigate(`/admin/physios/${id}/edit`);
  };

  const handleDelete = (id) => {
    if (window.confirm('Are you sure you want to delete this physiotherapist?')) {

    }
  };

  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 4 }}>
        <Typography variant="h4">Physiotherapist Management</Typography>
        <Button
          variant="contained"
          color="primary"
          onClick={() => navigate('/admin/physios/new')}
        >
          Add New Physiotherapist
        </Button>
      </Box>

      <Paper sx={{ width: '100%', overflow: 'hidden' }}>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell>Name</TableCell>
              <TableCell>Specialization</TableCell>
              <TableCell>Experience</TableCell>
              <TableCell>Status</TableCell>
              <TableCell>Actions</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {physios.map((physio) => (
              <TableRow key={physio.id}>
                <TableCell>{physio.name}</TableCell>
                <TableCell>{physio.specialization}</TableCell>
                <TableCell>{physio.experience} years</TableCell>
                <TableCell>{physio.status}</TableCell>
                <TableCell>
                  <IconButton onClick={() => handleEdit(physio.id)}>
                    <Edit />
                  </IconButton>
                  <IconButton onClick={() => handleDelete(physio.id)} color="error">
                    <Delete />
                  </IconButton>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </Paper>
    </Container>
  );
};

export default PhysioRegistration;