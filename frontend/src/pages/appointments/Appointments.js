import React, { useState, useEffect } from 'react';
import {
  Card, Table, TableBody, TableCell, TableContainer,
  TableHead, TableRow, Button, Box, Chip, Typography,
  Dialog, DialogTitle, DialogContent, DialogActions,
  TextField, MenuItem, Alert, Grid
} from '@mui/material';
import AddIcon        from '@mui/icons-material/Add';
import EventIcon      from '@mui/icons-material/Event';
import Layout         from '../../components/layout/Layout';
import PageHeader     from '../../components/common/PageHeader';
import LoadingSpinner from '../../components/common/LoadingSpinner';
import { appointmentAPI, patientAPI } from '../../services/api';
import { useAuth }    from '../../context/AuthContext';
import { APPOINTMENT_STATUS } from '../../utils/constants';
import { toast }      from 'react-toastify';

const statusColors = {
  scheduled:  '#1976d2',
  completed:  '#388e3c',
  cancelled:  '#d32f2f',
  no_show:    '#f57c00'
};

const Appointments = () => {
  const { isAdmin, isDoctor } = useAuth();
  const [appointments, setAppointments] = useState([]);
  const [patients, setPatients]         = useState([]);
  const [loading, setLoading]           = useState(true);
  const [openForm, setOpenForm]         = useState(false);
  const [error, setError]               = useState('');
  const [form, setForm]                 = useState({
    patient_id: '', appointment_date: '', reason: ''
  });

  useEffect(() => { fetchData(); }, []);

  const fetchData = async () => {
    try {
      const [aRes, pRes] = await Promise.all([
        appointmentAPI.getAll(),
        (isAdmin() || isDoctor()) ? patientAPI.getAll() : Promise.resolve({ data: { patients: [] } })
      ]);
      setAppointments(aRes.data.appointments);
      setPatients(pRes.data.patients);
    } catch {
      setError('Failed to load appointments');
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async () => {
    try {
      await appointmentAPI.create(form);
      toast.success('Appointment scheduled!');
      setOpenForm(false);
      setForm({ patient_id: '', appointment_date: '', reason: '' });
      fetchData();
    } catch (err) {
      toast.error('Failed to schedule appointment');
    }
  };

  const handleStatusUpdate = async (id, status) => {
    try {
      await appointmentAPI.update(id, { status });
      toast.success('Status updated!');
      fetchData();
    } catch {
      toast.error('Update failed');
    }
  };

  if (loading) return (
    <Layout pageTitle="Appointments">
      <LoadingSpinner message="Loading appointments..." />
    </Layout>
  );

  return (
    <Layout pageTitle="Appointments">
      <PageHeader
        title="Appointments"
        subtitle={`${appointments.length} total appointments`}
        action={
          <Button variant="contained" startIcon={<AddIcon />}
            onClick={() => setOpenForm(true)}
            sx={{ background: 'linear-gradient(135deg, #1976d2, #0d47a1)' }}>
            New Appointment
          </Button>
        }
      />

      {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}

      <Card elevation={2} sx={{ borderRadius: 3 }}>
        <TableContainer>
          <Table>
            <TableHead>
              <TableRow sx={{ bgcolor: '#f8f9fa' }}>
                <TableCell><b>Patient</b></TableCell>
                <TableCell><b>Doctor</b></TableCell>
                <TableCell><b>Date & Time</b></TableCell>
                <TableCell><b>Reason</b></TableCell>
                <TableCell><b>Status</b></TableCell>
                {(isAdmin() || isDoctor()) && <TableCell><b>Update Status</b></TableCell>}
              </TableRow>
            </TableHead>
            <TableBody>
              {appointments.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={6} align="center" sx={{ py: 4 }}>
                    <EventIcon sx={{ fontSize: 40, color: '#ccc', mb: 1 }} />
                    <Typography color="text.secondary">No appointments found</Typography>
                  </TableCell>
                </TableRow>
              ) : (
                appointments.map((a) => (
                  <TableRow key={a.id} hover>
                    <TableCell><Typography variant="body2" fontWeight={500}>{a.patient_name}</Typography></TableCell>
                    <TableCell><Typography variant="body2">{a.doctor_name || 'Unassigned'}</Typography></TableCell>
                    <TableCell>
                      <Typography variant="body2">
                        {new Date(a.appointment_date).toLocaleDateString('en-IN')}
                      </Typography>
                      <Typography variant="caption" color="text.secondary">
                        {new Date(a.appointment_date).toLocaleTimeString('en-IN',
                          { hour: '2-digit', minute: '2-digit' })}
                      </Typography>
                    </TableCell>
                    <TableCell>
                      <Typography variant="body2">{a.reason || '—'}</Typography>
                    </TableCell>
                    <TableCell>
                      <Chip label={a.status} size="small"
                        sx={{ bgcolor: statusColors[a.status], color: 'white',
                          textTransform: 'capitalize' }} />
                    </TableCell>
                    {(isAdmin() || isDoctor()) && (
                      <TableCell>
                        <TextField select size="small" value={a.status}
                          onChange={(e) => handleStatusUpdate(a.id, e.target.value)}
                          sx={{ minWidth: 130 }}>
                          {APPOINTMENT_STATUS.map(s => (
                            <MenuItem key={s} value={s} sx={{ textTransform: 'capitalize' }}>
                              {s.replace('_', ' ')}
                            </MenuItem>
                          ))}
                        </TextField>
                      </TableCell>
                    )}
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>
        </TableContainer>
      </Card>

      {/* Schedule Dialog */}
      <Dialog open={openForm} onClose={() => setOpenForm(false)} maxWidth="sm" fullWidth>
        <DialogTitle><Typography fontWeight={700}>Schedule Appointment</Typography></DialogTitle>
        <DialogContent>
          <Grid container spacing={2} mt={0.5}>
            <Grid item xs={12}>
              <TextField fullWidth select label="Patient"
                value={form.patient_id}
                onChange={(e) => setForm({ ...form, patient_id: e.target.value })}>
                {patients.map(p => (
                  <MenuItem key={p.id} value={p.id}>{p.name}</MenuItem>
                ))}
              </TextField>
            </Grid>
            <Grid item xs={12}>
              <TextField fullWidth label="Date & Time"
                type="datetime-local"
                value={form.appointment_date}
                onChange={(e) => setForm({ ...form, appointment_date: e.target.value })}
                InputLabelProps={{ shrink: true }} />
            </Grid>
            <Grid item xs={12}>
              <TextField fullWidth multiline rows={2} label="Reason"
                value={form.reason}
                onChange={(e) => setForm({ ...form, reason: e.target.value })} />
            </Grid>
          </Grid>
        </DialogContent>
        <DialogActions sx={{ p: 2 }}>
          <Button onClick={() => setOpenForm(false)}>Cancel</Button>
          <Button variant="contained" onClick={handleSubmit}
            disabled={!form.patient_id || !form.appointment_date}>
            Schedule
          </Button>
        </DialogActions>
      </Dialog>
    </Layout>
  );
};

export default Appointments;