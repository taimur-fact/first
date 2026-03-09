const mongoose = require('mongoose');

const vaccinationSchema = new mongoose.Schema({
  vaccine: String,
  date: Date,
  nextDueDate: Date,
  notes: String
});

const petSchema = new mongoose.Schema(
  {
    owner: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    name: { type: String, required: true },
    species: { type: String, default: 'dog' },
    breed: String,
    age: Number,
    weight: Number,
    gender: String,
    vaccinationHistory: [vaccinationSchema],
    diseases: [String],
    allergies: [String],
    reportUrls: [String],
    lostAlertActive: { type: Boolean, default: false }
  },
  { timestamps: true }
);

module.exports = mongoose.model('Pet', petSchema);
