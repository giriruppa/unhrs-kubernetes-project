const express = require('express');
const router = express.Router();
const {
  getPatientRecords,
  createRecord,
  updateRecord,
  deleteRecord
} = require('../controllers/recordController');
const { authenticate, authorize } = require('../middleware/auth');

router.use(authenticate);

router.get('/patient/:patientId', getPatientRecords);
router.post('/', authorize('doctor', 'admin'), createRecord);
router.put('/:id', authorize('doctor', 'admin'), updateRecord);
router.delete('/:id', authorize('admin'), deleteRecord);

module.exports = router;