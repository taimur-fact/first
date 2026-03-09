const mongoose = require('mongoose');

const clinicSettingSchema = new mongoose.Schema(
  {
    clinicName: { type: String, default: 'Family Pet Clinic' },
    autoApproveAppointments: { type: Boolean, default: true },
    openingHours: { type: String, default: '09:00 - 18:00' },
    emergencyPhone: { type: String, default: '+1-000-000-0000' },
    supportedLanguages: { type: [String], default: ['en', 'es'] }
  },
  { timestamps: true }
);

module.exports = mongoose.model('ClinicSetting', clinicSettingSchema);
