const mongoose = require('mongoose');

const medicalRecordSchema = new mongoose.Schema(
  {
    pet: { type: mongoose.Schema.Types.ObjectId, ref: 'Pet', required: true },
    appointment: { type: mongoose.Schema.Types.ObjectId, ref: 'Appointment' },
    doctor: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    diagnosis: String,
    prescription: String,
    treatmentNotes: String,
    diseases: [String],
    labReports: [String],
    vaccinations: [
      {
        vaccine: String,
        date: Date,
        nextDueDate: Date
      }
    ]
  },
  { timestamps: true }
);

module.exports = mongoose.model('MedicalRecord', medicalRecordSchema);
