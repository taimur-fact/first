const express = require('express');
const { listProducts, createProduct, paymentIntent, symptomChecker } = require('../controllers/miscController');
const { auth, authorize } = require('../middleware/auth');
const asyncHandler = require('../middleware/asyncHandler');

const router = express.Router();
router.get('/products', asyncHandler(listProducts));
router.post('/products', auth, authorize('admin'), asyncHandler(createProduct));
router.post('/payments/intent', auth, asyncHandler(paymentIntent));
router.post('/ai/symptom-checker', auth, asyncHandler(symptomChecker));

module.exports = router;
