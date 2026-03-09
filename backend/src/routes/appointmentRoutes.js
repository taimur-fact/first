const express = require('express');
const {
  bookAppointment,
  listAppointments,
  updateAppointmentStatus,
  doctorToday
} = require('../controllers/appointmentController');
const { auth, authorize } = require('../middleware/auth');
const asyncHandler = require('../middleware/asyncHandler');

const router = express.Router();
router.use(auth);
router.post('/', authorize('owner', 'admin'), asyncHandler(bookAppointment));
router.get('/', asyncHandler(listAppointments));
router.get('/doctor/today', authorize('doctor'), asyncHandler(doctorToday));
router.patch('/:id/status', authorize('doctor', 'admin'), asyncHandler(updateAppointmentStatus));

module.exports = router;
