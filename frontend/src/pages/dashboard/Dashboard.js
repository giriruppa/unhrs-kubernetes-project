import React, { useState, useEffect } from 'react';
import { Grid, Card, CardContent, Typography, Box, Alert } from '@mui/material';
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid,
  Tooltip, ResponsiveContainer, PieChart, Pie, Cell, Legend
} from 'recharts';
import PeopleIcon    from '@mui/icons-material/People';
import AssignmentIcon from '@mui/icons-material/Assignment';
import EventIcon     from '@mui/icons-material/Event';
import HealingIcon   from '@mui/icons-material/Healing';
import Layout        from '../../components/layout/Layout';
import StatCard      from '../../components/common/StatCard';
import LoadingSpinner from '../../components/common/LoadingSpinner';
import { patientAPI, recordAPI, appointmentAPI } from '../../services/api';
import { useAuth } from '../../context/AuthContext';

const COLORS = ['#1976d2', '#388e3c', '#f57c00', '#d32f2f', '#7b1fa2'];

const monthlyData = [
  { month: 'Jan', patients: 24, records: 45 },
  { month: 'Feb', patients: 30, records: 52 },
  { month: 'Mar', patients: 28, records: 48 },
  { month: 'Apr', patients: 35, records: 60 },
  { month: 'May', patients: 40, records: 72 },
  { month: 'Jun', patients: 38, records: 65 },
];

const Dashboard = () => {
  const { user, isAdmin, isDoctor } = useAuth();
  const [stats, setStats]   = useState({ patients: 0, records: 0, appointments: 0 });
  const [loading, setLoading] = useState(true);
  const [error, setError]   = useState('');

  useEffect(() => {
    fetchStats();
  }, []);

  const fetchStats = async () => {
    try {
      if (isAdmin() || isDoctor()) {
        const [pRes, aRes] = await Promise.all([
          patientAPI.getAll(),
          appointmentAPI.getAll()
        ]);
        setStats({
          patients:     pRes.data.count,
          appointments: aRes.data.count,
          records:      pRes.data.count * 3 // approximate
        });
      }
    } catch (err) {
      setError('Could not load dashboard data');
    } finally {
      setLoading(false);
    }
  };

  const pieData = [
    { name: 'Consultation', value: 45 },
    { name: 'Lab Results',  value: 25 },
    { name: 'Prescriptions',value: 20 },
    { name: 'Emergency',    value: 10 },
  ];

  if (loading) return (
    <Layout pageTitle="Dashboard">
      <LoadingSpinner message="Loading dashboard..." />
    </Layout>
  );

  return (
    <Layout pageTitle="Dashboard">
      {/* Welcome Banner */}
      <Box mb={3} p={3} borderRadius={3}
        sx={{ background: 'linear-gradient(135deg, #1976d2, #0d47a1)' }}>
        <Typography variant="h5" fontWeight={700} color="white">
          Welcome back, {user?.name}! 👋
        </Typography>
        <Typography color="rgba(255,255,255,0.8)" mt={0.5}>
          {new Date().toLocaleDateString('en-IN', {
            weekday: 'long', year: 'numeric',
            month: 'long', day: 'numeric'
          })}
        </Typography>
      </Box>

      {error && <Alert severity="warning" sx={{ mb: 2 }}>{error}</Alert>}

      {/* Stats Cards */}
      {(isAdmin() || isDoctor()) && (
        <Grid container spacing={3} mb={3}>
          <Grid item xs={12} sm={6} md={3}>
            <StatCard title="Total Patients" value={stats.patients}
              icon={<PeopleIcon />} color="#1976d2"
              subtitle="Registered patients" />
          </Grid>
          <Grid item xs={12} sm={6} md={3}>
            <StatCard title="Health Records" value={stats.records}
              icon={<AssignmentIcon />} color="#388e3c"
              subtitle="Total records created" />
          </Grid>
          <Grid item xs={12} sm={6} md={3}>
            <StatCard title="Appointments" value={stats.appointments}
              icon={<EventIcon />} color="#f57c00"
              subtitle="Scheduled appointments" />
          </Grid>
          <Grid item xs={12} sm={6} md={3}>
            <StatCard title="Active Cases" value={Math.floor(stats.patients * 0.3)}
              icon={<HealingIcon />} color="#d32f2f"
              subtitle="Ongoing treatments" />
          </Grid>
        </Grid>
      )}

      {/* Charts */}
      {(isAdmin() || isDoctor()) && (
        <Grid container spacing={3}>
          <Grid item xs={12} md={8}>
            <Card elevation={2} sx={{ borderRadius: 3 }}>
              <CardContent>
                <Typography variant="h6" fontWeight={700} mb={2}>
                  Monthly Activity
                </Typography>
                <ResponsiveContainer width="100%" height={250}>
                  <BarChart data={monthlyData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                    <XAxis dataKey="month" />
                    <YAxis />
                    <Tooltip />
                    <Legend />
                    <Bar dataKey="patients" fill="#1976d2" name="Patients" radius={[4,4,0,0]} />
                    <Bar dataKey="records"  fill="#388e3c" name="Records"  radius={[4,4,0,0]} />
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </Grid>

          <Grid item xs={12} md={4}>
            <Card elevation={2} sx={{ borderRadius: 3 }}>
              <CardContent>
                <Typography variant="h6" fontWeight={700} mb={2}>
                  Record Types
                </Typography>
                <ResponsiveContainer width="100%" height={250}>
                  <PieChart>
                    <Pie data={pieData} cx="50%" cy="50%"
                      innerRadius={60} outerRadius={90}
                      dataKey="value" label>
                      {pieData.map((_, i) => (
                        <Cell key={i} fill={COLORS[i % COLORS.length]} />
                      ))}
                    </Pie>
                    <Tooltip />
                    <Legend />
                  </PieChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </Grid>
        </Grid>
      )}

      {/* Patient view */}
      {user?.role === 'patient' && (
        <Box p={4} textAlign="center"
          sx={{ background: 'white', borderRadius: 3 }} elevation={2}>
          <HealingIcon sx={{ fontSize: 64, color: '#1976d2', mb: 2 }} />
          <Typography variant="h5" fontWeight={700}>
            Welcome to UNHRS Patient Portal
          </Typography>
          <Typography color="text.secondary" mt={1}>
            Use the sidebar to view your health records and appointments.
          </Typography>
        </Box>
      )}
    </Layout>
  );
};

export default Dashboard;