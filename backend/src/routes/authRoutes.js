const express = require('express');
const { register, login, profile } = require('../controllers/authController');
const { auth } = require('../middleware/auth');
const asyncHandler = require('../middleware/asyncHandler');

const router = express.Router();
router.post('/register', asyncHandler(register));
router.post('/login', asyncHandler(login));
router.get('/profile', auth, asyncHandler(profile));

module.exports = router;
