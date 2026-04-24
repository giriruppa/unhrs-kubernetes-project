const express = require('express');
const router = express.Router();
const {
  getAllAppointments,
  createAppointment,
  updateAppointment
} = require('../controllers/appointmentController');
const { authenticate, authorize } = require('../middleware/auth');

router.use(authenticate);

router.get('/', authorize('admin', 'doctor'), getAllAppointments);
router.post('/', createAppointment);
router.put('/:id', authorize('admin', 'doctor'), updateAppointment);

module.exports = router;