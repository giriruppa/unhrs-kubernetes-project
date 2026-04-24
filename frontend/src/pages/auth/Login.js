import React, { useState } from 'react';
import {
  Box, Card, CardContent, TextField, Button,
  Typography, Alert, InputAdornment, IconButton,
  Divider, Link
} from '@mui/material';
import VisibilityIcon     from '@mui/icons-material/Visibility';
import VisibilityOffIcon  from '@mui/icons-material/VisibilityOff';
import LocalHospitalIcon  from '@mui/icons-material/LocalHospital';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { authAPI } from '../../services/api';

const Login = () => {
  const navigate = useNavigate();
  const { login } = useAuth();

  const [form, setForm]         = useState({ email: '', password: '' });
  const [error, setError]       = useState('');
  const [loading, setLoading]   = useState(false);
  const [showPass, setShowPass] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.email || !form.password) {
      setError('Please fill in all fields');
      return;
    }
    setLoading(true);
    try {
      const res = await authAPI.login(form);
      login(res.data.token, res.data.user);
      navigate('/dashboard');
    } catch (err) {
      setError(err.response?.data?.message || 'Login failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Box minHeight="100vh" display="flex" alignItems="center"
      justifyContent="center"
      sx={{ background: 'linear-gradient(135deg, #0a1628 0%, #1a237e 50%, #0d47a1 100%)' }}>

      <Card sx={{ width: 420, borderRadius: 4, overflow: 'hidden' }} elevation={20}>

        {/* Header */}
        <Box sx={{
          background: 'linear-gradient(135deg, #1976d2, #0d47a1)',
          p: 4, textAlign: 'center'
        }}>
          <LocalHospitalIcon sx={{ fontSize: 52, color: 'white', mb: 1 }} />
          <Typography variant="h5" fontWeight={800} color="white">
            UNHRS
          </Typography>
          <Typography variant="body2" color="rgba(255,255,255,0.8)" mt={0.5}>
            Universal National Health Record System
          </Typography>
        </Box>

        <CardContent sx={{ p: 4 }}>
          <Typography variant="h6" fontWeight={700} mb={3} color="text.primary">
            Sign In to Your Account
          </Typography>

          {error && (
            <Alert severity="error" sx={{ mb: 2 }} onClose={() => setError('')}>
              {error}
            </Alert>
          )}

          <form onSubmit={handleSubmit}>
            <TextField
              fullWidth label="Email Address" name="email"
              type="email" value={form.email}
              onChange={handleChange} margin="normal"
              required autoFocus
            />

            <TextField
              fullWidth label="Password" name="password"
              type={showPass ? 'text' : 'password'}
              value={form.password} onChange={handleChange}
              margin="normal" required
              InputProps={{
                endAdornment: (
                  <InputAdornment position="end">
                    <IconButton onClick={() => setShowPass(!showPass)} edge="end">
                      {showPass ? <VisibilityOffIcon /> : <VisibilityIcon />}
                    </IconButton>
                  </InputAdornment>
                )
              }}
            />

            <Button type="submit" fullWidth variant="contained"
              size="large" disabled={loading}
              sx={{ mt: 3, py: 1.5, borderRadius: 2,
                background: 'linear-gradient(135deg, #1976d2, #0d47a1)',
                fontWeight: 700, fontSize: 15 }}>
              {loading ? 'Signing In...' : 'Sign In'}
            </Button>
          </form>

          <Divider sx={{ my: 3 }} />

          <Box textAlign="center">
            <Typography variant="body2" color="text.secondary">
              Don't have an account?{' '}
              <Link href="/register" fontWeight={600} underline="hover">
                Register here
              </Link>
            </Typography>
          </Box>

          {/* Demo credentials helper */}
          <Box mt={2} p={1.5} bgcolor="#f5f5f5" borderRadius={2}>
            <Typography variant="caption" color="text.secondary" display="block" fontWeight={600}>
              Demo Credentials:
            </Typography>
            <Typography variant="caption" color="text.secondary" display="block">
              Admin: admin@unhrs.com / Admin@123
            </Typography>
          </Box>
        </CardContent>
      </Card>
    </Box>
  );
};

export default Login;