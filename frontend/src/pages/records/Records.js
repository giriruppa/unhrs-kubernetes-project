import React, { useState, useEffect } from 'react';
import {
  Card, Table, TableBody, TableCell, TableContainer,
  TableHead, TableRow, Button, Box, Chip, Typography,
  Dialog, DialogTitle, DialogContent, DialogActions,
  TextField, MenuItem, Alert, Grid
} from '@mui/material';
import AddIcon         from '@mui/icons-material/Add';
import MedicalIcon     from '@mui/icons-material/MedicalServices';
import Layout          from '../../components/layout/Layout';
import PageHeader      from '../../components/common/PageHeader';
import LoadingSpinner  from '../../components/common/LoadingSpinner';
import { recordAPI, patientAPI } from '../../services/api';
import { useAuth }     from '../../context/AuthContext';
import { RECORD_TYPES } from '../../utils/constants';
import { toast }       from 'react-toastify';

const typeColors = {
  consultation: '#1976d2', lab_result: '#388e3c',
  prescription: '#f57c00', surgery: '#d32f2f', emergency: '#7b1fa2'
};

const Records = () => {
  const { isDoctor, isAdmin, user } = useAuth();
  const [records, setRecords]       = useState([]);
  const [patients, setPatients]     = useState([]);
  const [loading, setLoading]       = useState(true);
  const [openForm, setOpenForm]     = useState(false);
  const [error, setError]           = useState('');
  const [form, setForm]             = useState({
    patient_id: '', diagnosis: '',
    prescription: '', notes: '', record_type: 'consultation'
  });

  useEffect(() => { fetchData(); }, []);

  const fetchData = async () => {
    try {
      if (isDoctor() || isAdmin()) {
        const pRes = await patientAPI.getAll();
        setPatients(pRes.data.patients);
        // Load records for first patient as example
        if (pRes.data.patients.length > 0) {
          const rRes = await recordAPI.getByPatient(pRes.data.patients[0].id);
          setRecords(rRes.data.records);
        }
      }
    } catch (err) {
      setError('Failed to load records');
    } finally {
      setLoading(false);
    }
  };

  const handlePatientChange = async (patientId) => {
    setForm({ ...form, patient_id: patientId });
    if (patientId) {
      try {
        const res = await recordAPI.getByPatient(patientId);
        setRecords(res.data.records);
      } catch { setError('Failed to load records'); }
    }
  };

  const handleSubmit = async () => {
    try {
      await recordAPI.create(form);
      toast.success('Health record created!');
      setOpenForm(false);
      setForm({ patient_id: form.patient_id, diagnosis: '',
        prescription: '', notes: '', record_type: 'consultation' });
      handlePatientChange(form.patient_id);
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to create record');
    }
  };

  if (loading) return (
    <Layout pageTitle="Health Records">
      <LoadingSpinner message="Loading records..." />
    </Layout>
  );

  return (
    <Layout pageTitle="Health Records">
      <PageHeader
        title="Health Records"
        subtitle="Manage patient health records"
        action={
          (isDoctor() || isAdmin()) && (
            <Button variant="contained" startIcon={<AddIcon />}
              onClick={() => setOpenForm(true)}
              sx={{ background: 'linear-gradient(135deg, #1976d2, #0d47a1)' }}>
              New Record
            </Button>
          )
        }
      />

      {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}

      {/* Patient selector */}
      {(isDoctor() || isAdmin()) && (
        <Box mb={3}>
          <TextField select label="Select Patient to view records"
            value={form.patient_id}
            onChange={(e) => handlePatientChange(e.target.value)}
            sx={{ width: 350 }}>
            {patients.map(p => (
              <MenuItem key={p.id} value={p.id}>{p.name}</MenuItem>
            ))}
          </TextField>
        </Box>
      )}

      <Card elevation={2} sx={{ borderRadius: 3 }}>
        <TableContainer>
          <Table>
            <TableHead>
              <TableRow sx={{ bgcolor: '#f8f9fa' }}>
                <TableCell><b>Date</b></TableCell>
                <TableCell><b>Type</b></TableCell>
                <TableCell><b>Diagnosis</b></TableCell>
                <TableCell><b>Prescription</b></TableCell>
                <TableCell><b>Doctor</b></TableCell>
                <TableCell><b>Notes</b></TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {records.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={6} align="center" sx={{ py: 4 }}>
                    <MedicalIcon sx={{ fontSize: 40, color: '#ccc', mb: 1 }} />
                    <Typography color="text.secondary">
                      No records found. Select a patient or create a new record.
                    </Typography>
                  </TableCell>
                </TableRow>
              ) : (
                records.map((r) => (
                  <TableRow key={r.id} hover>
                    <TableCell>
                      {new Date(r.visit_date).toLocaleDateString('en-IN')}
                    </TableCell>
                    <TableCell>
                      <Chip label={r.record_type} size="small"
                        sx={{ bgcolor: typeColors[r.record_type] || '#757575',
                          color: 'white', fontSize: 11, textTransform: 'capitalize' }} />
                    </TableCell>
                    <TableCell>
                      <Typography variant="body2" fontWeight={500}>
                        {r.diagnosis}
                      </Typography>
                    </TableCell>
                    <TableCell>
                      <Typography variant="body2" color="text.secondary">
                        {r.prescription || '—'}
                      </Typography>
                    </TableCell>
                    <TableCell>
                      <Typography variant="body2">{r.doctor_name || 'N/A'}</Typography>
                    </TableCell>
                    <TableCell>
                      <Typography variant="caption" color="text.secondary">
                        {r.notes || '—'}
                      </Typography>
                    </TableCell>
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>
        </TableContainer>
      </Card>

      {/* Create Record Dialog */}
      <Dialog open={openForm} onClose={() => setOpenForm(false)}
        maxWidth="sm" fullWidth>
        <DialogTitle>
          <Typography fontWeight={700}>Create New Health Record</Typography>
        </DialogTitle>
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
              <TextField fullWidth select label="Record Type"
                value={form.record_type}
                onChange={(e) => setForm({ ...form, record_type: e.target.value })}>
                {RECORD_TYPES.map(t => (
                  <MenuItem key={t} value={t} sx={{ textTransform: 'capitalize' }}>
                    {t.replace('_', ' ')}
                  </MenuItem>
                ))}
              </TextField>
            </Grid>
            <Grid item xs={12}>
              <TextField fullWidth multiline rows={3} label="Diagnosis *"
                value={form.diagnosis}
                onChange={(e) => setForm({ ...form, diagnosis: e.target.value })} />
            </Grid>
            <Grid item xs={12}>
              <TextField fullWidth multiline rows={2} label="Prescription"
                value={form.prescription}
                onChange={(e) => setForm({ ...form, prescription: e.target.value })} />
            </Grid>
            <Grid item xs={12}>
              <TextField fullWidth multiline rows={2} label="Notes"
                value={form.notes}
                onChange={(e) => setForm({ ...form, notes: e.target.value })} />
            </Grid>
          </Grid>
        </DialogContent>
        <DialogActions sx={{ p: 2 }}>
          <Button onClick={() => setOpenForm(false)}>Cancel</Button>
          <Button variant="contained" onClick={handleSubmit}
            disabled={!form.patient_id || !form.diagnosis}>
            Save Record
          </Button>
        </DialogActions>
      </Dialog>
    </Layout>
  );
};

export default Records;