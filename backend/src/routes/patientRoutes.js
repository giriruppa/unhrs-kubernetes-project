const express = require('express');
const router = express.Router();
const {
  getAllPatients,
  getPatientById,
  updatePatient
} = require('../controllers/patientController');
const { authenticate, authorize } = require('../middleware/auth');

// All patient routes require login
router.use(authenticate);

// Doctors and admins can see all patients
router.get('/', authorize('admin', 'doctor'), getAllPatients);

// Any logged-in user can view a patient by ID
router.get('/:id', getPatientById);

// Patient can update their own profile, doctor/admin can update any
router.put('/:id', updatePatient);

module.exports = router;