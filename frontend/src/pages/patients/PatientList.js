import React, { useState, useEffect } from 'react';
import {
  Card, Table, TableBody, TableCell, TableContainer,
  TableHead, TableRow, Button, TextField, Box,
  Chip, Avatar, Typography, InputAdornment, Alert
} from '@mui/material';
import SearchIcon  from '@mui/icons-material/Search';
import PersonIcon  from '@mui/icons-material/Person';
import { useNavigate } from 'react-router-dom';
import Layout      from '../../components/layout/Layout';
import PageHeader  from '../../components/common/PageHeader';
import LoadingSpinner from '../../components/common/LoadingSpinner';
import { patientAPI } from '../../services/api';

const PatientList = () => {
  const navigate = useNavigate();
  const [patients, setPatients] = useState([]);
  const [filtered, setFiltered] = useState([]);
  const [search, setSearch]     = useState('');
  const [loading, setLoading]   = useState(true);
  const [error, setError]       = useState('');

  useEffect(() => { fetchPatients(); }, []);

  useEffect(() => {
    const q = search.toLowerCase();
    setFiltered(
      patients.filter(p =>
        p.name.toLowerCase().includes(q) ||
        p.email.toLowerCase().includes(q) ||
        (p.blood_group || '').toLowerCase().includes(q)
      )
    );
  }, [search, patients]);

  const fetchPatients = async () => {
    try {
      const res = await patientAPI.getAll();
      setPatients(res.data.patients);
      setFiltered(res.data.patients);
    } catch (err) {
      setError('Failed to load patients');
    } finally {
      setLoading(false);
    }
  };

  const bloodGroupColor = (bg) => {
    const colors = { 'A+':'#d32f2f','A-':'#f44336','B+':'#1976d2',
      'B-':'#42a5f5','AB+':'#7b1fa2','AB-':'#ce93d8',
      'O+':'#388e3c','O-':'#81c784' };
    return colors[bg] || '#757575';
  };

  if (loading) return (
    <Layout pageTitle="Patients">
      <LoadingSpinner message="Loading patients..." />
    </Layout>
  );

  return (
    <Layout pageTitle="Patients">
      <PageHeader
        title="Patient Management"
        subtitle={`${filtered.length} patients found`}
      />

      {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}

      {/* Search */}
      <Box mb={3}>
        <TextField
          placeholder="Search by name, email, blood group..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          InputProps={{
            startAdornment: (
              <InputAdornment position="start">
                <SearchIcon color="action" />
              </InputAdornment>
            )
          }}
          sx={{ width: 380 }}
        />
      </Box>

      <Card elevation={2} sx={{ borderRadius: 3 }}>
        <TableContainer>
          <Table>
            <TableHead>
              <TableRow sx={{ bgcolor: '#f8f9fa' }}>
                <TableCell><b>Patient</b></TableCell>
                <TableCell><b>Contact</b></TableCell>
                <TableCell><b>Blood Group</b></TableCell>
                <TableCell><b>Gender</b></TableCell>
                <TableCell><b>Emergency Contact</b></TableCell>
                <TableCell><b>Registered</b></TableCell>
                <TableCell><b>Actions</b></TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {filtered.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={7} align="center" sx={{ py: 4 }}>
                    <PersonIcon sx={{ fontSize: 40, color: '#ccc', mb: 1 }} />
                    <Typography color="text.secondary">No patients found</Typography>
                  </TableCell>
                </TableRow>
              ) : (
                filtered.map((patient) => (
                  <TableRow key={patient.id} hover>
                    <TableCell>
                      <Box display="flex" alignItems="center" gap={1.5}>
                        <Avatar sx={{ bgcolor: '#1976d2', width: 36, height: 36, fontSize: 14 }}>
                          {patient.name?.charAt(0).toUpperCase()}
                        </Avatar>
                        <Box>
                          <Typography variant="body2" fontWeight={600}>
                            {patient.name}
                          </Typography>
                          <Typography variant="caption" color="text.secondary">
                            ID: {patient.id}
                          </Typography>
                        </Box>
                      </Box>
                    </TableCell>
                    <TableCell>
                      <Typography variant="body2">{patient.email}</Typography>
                      <Typography variant="caption" color="text.secondary">
                        {patient.phone || 'No phone'}
                      </Typography>
                    </TableCell>
                    <TableCell>
                      {patient.blood_group ? (
                        <Chip label={patient.blood_group} size="small"
                          sx={{ bgcolor: bloodGroupColor(patient.blood_group),
                            color: 'white', fontWeight: 700 }} />
                      ) : (
                        <Typography variant="caption" color="text.secondary">
                          Not set
                        </Typography>
                      )}
                    </TableCell>
                    <TableCell>
                      <Typography variant="body2" sx={{ textTransform: 'capitalize' }}>
                        {patient.gender || 'Not set'}
                      </Typography>
                    </TableCell>
                    <TableCell>
                      <Typography variant="body2">
                        {patient.emergency_contact || 'Not set'}
                      </Typography>
                    </TableCell>
                    <TableCell>
                      <Typography variant="caption" color="text.secondary">
                        {new Date(patient.created_at).toLocaleDateString('en-IN')}
                      </Typography>
                    </TableCell>
                    <TableCell>
                      <Button variant="outlined" size="small"
                        onClick={() => navigate(`/patients/${patient.id}`)}>
                        View
                      </Button>
                    </TableCell>
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>
        </TableContainer>
      </Card>
    </Layout>
  );
};

export default PatientList;