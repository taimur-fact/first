const Pet = require('../models/Pet');

const createPet = async (req, res) => {
  const pet = await Pet.create({ ...req.body, owner: req.user._id });
  res.status(201).json(pet);
};

const listPets = async (req, res) => {
  const query = req.user.role === 'owner' ? { owner: req.user._id } : {};
  const pets = await Pet.find(query).populate('owner', 'name email phone');
  res.json(pets);
};

const updatePet = async (req, res) => {
  const pet = await Pet.findByIdAndUpdate(req.params.id, req.body, { new: true });
  res.json(pet);
};

const lostAlert = async (req, res) => {
  const pet = await Pet.findByIdAndUpdate(
    req.params.id,
    { lostAlertActive: req.body.active },
    { new: true }
  );
  res.json(pet);
};

module.exports = { createPet, listPets, updatePet, lostAlert };
