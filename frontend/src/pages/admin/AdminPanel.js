import React, { useState, useEffect } from 'react';
import {
  Grid, Card, CardContent, Typography, Box,
  Table, TableBody, TableCell, TableContainer,
  TableHead, TableRow, Chip, Alert
} from '@mui/material';
import SecurityIcon  from '@mui/icons-material/Security';
import PeopleIcon    from '@mui/icons-material/People';
import StorageIcon   from '@mui/icons-material/Storage';
import SpeedIcon     from '@mui/icons-material/Speed';
import Layout        from '../../components/layout/Layout';
import PageHeader    from '../../components/common/PageHeader';
import StatCard      from '../../components/common/StatCard';
import LoadingSpinner from '../../components/common/LoadingSpinner';
import { patientAPI, appointmentAPI } from '../../services/api';

const AdminPanel = () => {
  const [stats, setStats]   = useState({ patients: 0, appointments: 0 });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetch = async () => {
      try {
        const [p, a] = await Promise.all([
          patientAPI.getAll(),
          appointmentAPI.getAll()
        ]);
        setStats({ patients: p.data.count, appointments: a.data.count });
      } finally {
        setLoading(false);
      }
    };
    fetch();
  }, []);

  // Mock system info
  const systemInfo = [
    { label: 'Backend API',    status: 'Healthy',  color: '#388e3c' },
    { label: 'PostgreSQL DB',  status: 'Healthy',  color: '#388e3c' },
    { label: 'Kubernetes',     status: 'Running',  color: '#1976d2' },
    { label: 'Prometheus',     status: 'Active',   color: '#f57c00' },
    { label: 'Grafana',        status: 'Active',   color: '#f57c00' },
  ];

  if (loading) return (
    <Layout pageTitle="Admin Panel">
      <LoadingSpinner message="Loading admin data..." />
    </Layout>
  );

  return (
    <Layout pageTitle="Admin Panel">
      <PageHeader
        title="Admin Control Panel"
        subtitle="System overview and management"
      />

      <Grid container spacing={3} mb={3}>
        <Grid item xs={12} sm={6} md={3}>
          <StatCard title="Total Patients" value={stats.patients}
            icon={<PeopleIcon />} color="#1976d2" />
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <StatCard title="Appointments" value={stats.appointments}
            icon={<SecurityIcon />} color="#388e3c" />
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <StatCard title="API Uptime" value="99.9%"
            icon={<SpeedIcon />} color="#f57c00" />
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <StatCard title="DB Connections" value="5/20"
            icon={<StorageIcon />} color="#7b1fa2" />
        </Grid>
      </Grid>

      {/* System Health */}
      <Card elevation={2} sx={{ borderRadius: 3, mb: 3 }}>
        <CardContent>
          <Typography variant="h6" fontWeight={700} mb={2}>
            System Health Status
          </Typography>
          <TableContainer>
            <Table size="small">
              <TableHead>
                <TableRow sx={{ bgcolor: '#f8f9fa' }}>
                  <TableCell><b>Service</b></TableCell>
                  <TableCell><b>Status</b></TableCell>
                  <TableCell><b>Info</b></TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {systemInfo.map((s, i) => (
                  <TableRow key={i} hover>
                    <TableCell>
                      <Typography variant="body2" fontWeight={500}>{s.label}</Typography>
                    </TableCell>
                    <TableCell>
                      <Chip label={s.status} size="small"
                        sx={{ bgcolor: s.color, color: 'white' }} />
                    </TableCell>
                    <TableCell>
                      <Typography variant="caption" color="text.secondary">
                        {s.label === 'Backend API' ? 'http://localhost:5000/health' :
                         s.label === 'Grafana'     ? 'NodePort: 3000' :
                         s.label === 'Prometheus'  ? 'NodePort: 9090' : '—'}
                      </Typography>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>
        </CardContent>
      </Card>

      <Alert severity="info">
        Kubernetes monitoring dashboards are accessible via Grafana on port 3000
        after deployment to Azure VMs.
      </Alert>
    </Layout>
  );
};

export default AdminPanel;