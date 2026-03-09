const MedicalRecord = require('../models/MedicalRecord');

const addMedicalRecord = async (req, res) => {
  const record = await MedicalRecord.create({ ...req.body, doctor: req.user._id });
  res.status(201).json(record);
};

const listMedicalRecords = async (req, res) => {
  const records = await MedicalRecord.find({ pet: req.params.petId }).populate('doctor', 'name');
  res.json(records);
};

module.exports = { addMedicalRecord, listMedicalRecords };
