require('dotenv').config();
const mongoose = require('mongoose');
const connectDB = require('../src/config/db');
const User = require('../src/models/User');

(async () => {
  await connectDB();
  await User.deleteMany({ email: { $in: ['admin@clinic.com', 'doctor@clinic.com', 'owner@clinic.com'] } });

  await User.create([
    { name: 'Clinic Admin', email: 'admin@clinic.com', password: 'Password123!', role: 'admin' },
    { name: 'Dr. Mia', email: 'doctor@clinic.com', password: 'Password123!', role: 'doctor' },
    { name: 'John Owner', email: 'owner@clinic.com', password: 'Password123!', role: 'owner' }
  ]);

  console.log('Seed completed');
  await mongoose.disconnect();
})();
