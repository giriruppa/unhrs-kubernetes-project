import React, { useState } from 'react';
import {
  Box, Card, CardContent, TextField, Button,
  Typography, Alert, MenuItem, Link, Grid
} from '@mui/material';
import LocalHospitalIcon from '@mui/icons-material/LocalHospital';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { authAPI } from '../../services/api';

const Register = () => {
  const navigate = useNavigate();
  const { login } = useAuth();

  const [form, setForm]       = useState({
    name: '', email: '', password: '',
    confirmPassword: '', role: 'patient', phone: ''
  });
  const [error, setError]     = useState('');
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (form.password !== form.confirmPassword) {
      setError('Passwords do not match');
      return;
    }
    if (form.password.length < 6) {
      setError('Password must be at least 6 characters');
      return;
    }
    setLoading(true);
    try {
      const { confirmPassword, ...submitData } = form;
      const res = await authAPI.register(submitData);
      login(res.data.token, res.data.user);
      navigate('/dashboard');
    } catch (err) {
      setError(err.response?.data?.message || 'Registration failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Box minHeight="100vh" display="flex" alignItems="center"
      justifyContent="center" py={4}
      sx={{ background: 'linear-gradient(135deg, #0a1628 0%, #1a237e 50%, #0d47a1 100%)' }}>

      <Card sx={{ width: 500, borderRadius: 4 }} elevation={20}>
        <Box sx={{
          background: 'linear-gradient(135deg, #1976d2, #0d47a1)',
          p: 3, textAlign: 'center'
        }}>
          <LocalHospitalIcon sx={{ fontSize: 44, color: 'white' }} />
          <Typography variant="h6" fontWeight={800} color="white">
            Create Account — UNHRS
          </Typography>
        </Box>

        <CardContent sx={{ p: 4 }}>
          {error && (
            <Alert severity="error" sx={{ mb: 2 }} onClose={() => setError('')}>
              {error}
            </Alert>
          )}

          <form onSubmit={handleSubmit}>
            <Grid container spacing={2}>
              <Grid item xs={12}>
                <TextField fullWidth label="Full Name" name="name"
                  value={form.name} onChange={handleChange} required />
              </Grid>
              <Grid item xs={12}>
                <TextField fullWidth label="Email" name="email"
                  type="email" value={form.email}
                  onChange={handleChange} required />
              </Grid>
              <Grid item xs={6}>
                <TextField fullWidth label="Password" name="password"
                  type="password" value={form.password}
                  onChange={handleChange} required />
              </Grid>
              <Grid item xs={6}>
                <TextField fullWidth label="Confirm Password"
                  name="confirmPassword" type="password"
                  value={form.confirmPassword}
                  onChange={handleChange} required />
              </Grid>
              <Grid item xs={6}>
                <TextField fullWidth label="Phone" name="phone"
                  value={form.phone} onChange={handleChange} />
              </Grid>
              <Grid item xs={6}>
                <TextField fullWidth select label="Role"
                  name="role" value={form.role} onChange={handleChange}>
                  <MenuItem value="patient">Patient</MenuItem>
                  <MenuItem value="doctor">Doctor</MenuItem>
                  <MenuItem value="admin">Admin</MenuItem>
                </TextField>
              </Grid>
            </Grid>

            <Button type="submit" fullWidth variant="contained"
              size="large" disabled={loading}
              sx={{ mt: 3, py: 1.5, borderRadius: 2,
                background: 'linear-gradient(135deg, #1976d2, #0d47a1)',
                fontWeight: 700 }}>
              {loading ? 'Creating Account...' : 'Create Account'}
            </Button>
          </form>

          <Box textAlign="center" mt={2}>
            <Typography variant="body2" color="text.secondary">
              Already have an account?{' '}
              <Link href="/login" fontWeight={600} underline="hover">
                Sign In
              </Link>
            </Typography>
          </Box>
        </CardContent>
      </Card>
    </Box>
  );
};

export default Register;