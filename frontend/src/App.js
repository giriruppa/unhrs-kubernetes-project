import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { ThemeProvider, createTheme, CssBaseline } from '@mui/material';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

import { AuthProvider, useAuth } from './context/AuthContext';
import LoadingSpinner from './components/common/LoadingSpinner';

import Login        from './pages/auth/Login';
import Register     from './pages/auth/Register';
import Dashboard    from './pages/dashboard/Dashboard';
import PatientList  from './pages/patients/PatientList';
import Records      from './pages/records/Records';
import Appointments from './pages/appointments/Appointments';
import AdminPanel   from './pages/admin/AdminPanel';

// MUI Theme
const theme = createTheme({
  palette: {
    primary:    { main: '#1976d2' },
    secondary:  { main: '#388e3c' },
    background: { default: '#f4f6f9' }
  },
  typography: {
    fontFamily: "'Inter', 'Roboto', sans-serif"
  },
  components: {
    MuiButton: {
      styleOverrides: {
        root: { borderRadius: 8, textTransform: 'none', fontWeight: 600 }
      }
    },
    MuiCard: {
      styleOverrides: { root: { borderRadius: 12 } }
    }
  }
});

// Protected route wrapper
const ProtectedRoute = ({ children, roles }) => {
  const { isAuthenticated, user, loading } = useAuth();
  if (loading) return <LoadingSpinner />;
  if (!isAuthenticated) return <Navigate to="/login" replace />;
  if (roles && !roles.includes(user?.role)) return <Navigate to="/dashboard" replace />;
  return children;
};

const AppRoutes = () => {
  const { isAuthenticated, loading } = useAuth();
  if (loading) return <LoadingSpinner message="Loading UNHRS..." />;

  return (
    <Routes>
      {/* Public routes */}
      <Route path="/login"    element={!isAuthenticated ? <Login />    : <Navigate to="/dashboard" />} />
      <Route path="/register" element={!isAuthenticated ? <Register /> : <Navigate to="/dashboard" />} />

      {/* Protected routes — all logged in users */}
      <Route path="/dashboard" element={
        <ProtectedRoute><Dashboard /></ProtectedRoute>
      } />
      <Route path="/records" element={
        <ProtectedRoute><Records /></ProtectedRoute>
      } />
      <Route path="/appointments" element={
        <ProtectedRoute><Appointments /></ProtectedRoute>
      } />

      {/* Doctor + Admin only */}
      <Route path="/patients" element={
        <ProtectedRoute roles={['admin', 'doctor']}>
          <PatientList />
        </ProtectedRoute>
      } />

      {/* Admin only */}
      <Route path="/admin" element={
        <ProtectedRoute roles={['admin']}>
          <AdminPanel />
        </ProtectedRoute>
      } />

      {/* Default redirect */}
      <Route path="/"  element={<Navigate to="/dashboard" />} />
      <Route path="*"  element={<Navigate to="/dashboard" />} />
    </Routes>
  );
};

function App() {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <AuthProvider>
        <BrowserRouter>
          <AppRoutes />
          <ToastContainer
            position="top-right"
            autoClose={3000}
            hideProgressBar={false}
          />
        </BrowserRouter>
      </AuthProvider>
    </ThemeProvider>
  );
}

export default App;