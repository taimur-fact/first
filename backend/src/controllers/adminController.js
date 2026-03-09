const User = require('../models/User');
const Appointment = require('../models/Appointment');
const Service = require('../models/Service');
const ClinicSetting = require('../models/ClinicSetting');

const getAnalytics = async (_req, res) => {
  const [users, appointments, doctors] = await Promise.all([
    User.countDocuments(),
    Appointment.countDocuments(),
    User.countDocuments({ role: 'doctor' })
  ]);

  res.json({ users, appointments, doctors });
};

const listUsers = async (_req, res) => res.json(await User.find());
const listDoctors = async (_req, res) => res.json(await User.find({ role: 'doctor' }));

const createService = async (req, res) => res.status(201).json(await Service.create(req.body));
const listServices = async (_req, res) => res.json(await Service.find());

const getSettings = async (_req, res) => {
  const settings = (await ClinicSetting.findOne()) || (await ClinicSetting.create({}));
  res.json(settings);
};

const updateSettings = async (req, res) => {
  const existing = await ClinicSetting.findOne();
  const settings = await ClinicSetting.findByIdAndUpdate(existing._id, req.body, { new: true });
  res.json(settings);
};

module.exports = {
  getAnalytics,
  listUsers,
  listDoctors,
  createService,
  listServices,
  getSettings,
  updateSettings
};
