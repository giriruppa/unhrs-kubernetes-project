// When running locally with npm start → use localhost:5000
// When running in Docker/Kubernetes → use /api (NGINX proxies it)
export const API_URL = process.env.REACT_APP_API_URL || '/api';

export const ROLES = {
  ADMIN:   'admin',
  DOCTOR:  'doctor',
  PATIENT: 'patient'
};

export const RECORD_TYPES = [
  'consultation',
  'lab_result',
  'prescription',
  'surgery',
  'emergency'
];

export const APPOINTMENT_STATUS = [
  'scheduled',
  'completed',
  'cancelled',
  'no_show'
];

export const BLOOD_GROUPS = [
  'A+', 'A-', 'B+', 'B-',
  'AB+', 'AB-', 'O+', 'O-'
];