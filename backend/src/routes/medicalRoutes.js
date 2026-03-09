const express = require('express');
const { addMedicalRecord, listMedicalRecords } = require('../controllers/medicalController');
const { auth, authorize } = require('../middleware/auth');
const asyncHandler = require('../middleware/asyncHandler');

const router = express.Router();
router.use(auth);
router.post('/', authorize('doctor'), asyncHandler(addMedicalRecord));
router.get('/pet/:petId', asyncHandler(listMedicalRecords));

module.exports = router;
