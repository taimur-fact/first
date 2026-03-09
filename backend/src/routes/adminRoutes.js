const express = require('express');
const {
  getAnalytics,
  listUsers,
  listDoctors,
  createService,
  listServices,
  getSettings,
  updateSettings
} = require('../controllers/adminController');
const { auth, authorize } = require('../middleware/auth');
const asyncHandler = require('../middleware/asyncHandler');

const router = express.Router();
router.use(auth, authorize('admin'));
router.get('/analytics', asyncHandler(getAnalytics));
router.get('/users', asyncHandler(listUsers));
router.get('/doctors', asyncHandler(listDoctors));
router.post('/services', asyncHandler(createService));
router.get('/services', asyncHandler(listServices));
router.get('/settings', asyncHandler(getSettings));
router.patch('/settings', asyncHandler(updateSettings));

module.exports = router;
