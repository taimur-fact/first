const express = require('express');
const { createPet, listPets, updatePet, lostAlert } = require('../controllers/petController');
const { auth } = require('../middleware/auth');
const asyncHandler = require('../middleware/asyncHandler');

const router = express.Router();
router.use(auth);
router.post('/', asyncHandler(createPet));
router.get('/', asyncHandler(listPets));
router.patch('/:id', asyncHandler(updatePet));
router.post('/:id/lost-alert', asyncHandler(lostAlert));

module.exports = router;
