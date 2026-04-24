// Central file for ALL API calls to backend
// Every component uses these functions instead of writing fetch/axios directly

import axios from 'axios';
import { API_URL } from '../utils/constants';

// Create axios instance with base URL
const api = axios.create({
  baseURL: API_URL,
  headers: { 'Content-Type': 'application/json' }
});

// Interceptor: automatically add token to every request
// So you don't have to manually add it in every API call
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Interceptor: handle token expiry globally
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

// ─── AUTH ─────────────────────────────────────────────
export const authAPI = {
  register: (data) => api.post('/auth/register', data),
  login:    (data) => api.post('/auth/login', data),
  profile:  ()     => api.get('/auth/profile')
};

// ─── PATIENTS ─────────────────────────────────────────
export const patientAPI = {
  getAll:    ()         => api.get('/patients'),
  getById:   (id)       => api.get(`/patients/${id}`),
  update:    (id, data) => api.put(`/patients/${id}`, data)
};

// ─── RECORDS ──────────────────────────────────────────
export const recordAPI = {
  getByPatient: (patientId) => api.get(`/records/patient/${patientId}`),
  create:       (data)      => api.post('/records', data),
  update:       (id, data)  => api.put(`/records/${id}`, data),
  delete:       (id)        => api.delete(`/records/${id}`)
};

// ─── APPOINTMENTS ─────────────────────────────────────
export const appointmentAPI = {
  getAll:  ()         => api.get('/appointments'),
  create:  (data)     => api.post('/appointments', data),
  update:  (id, data) => api.put(`/appointments/${id}`, data)
};

export default api;