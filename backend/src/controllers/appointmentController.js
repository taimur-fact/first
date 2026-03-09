const dayjs = require('dayjs');
const Appointment = require('../models/Appointment');
const User = require('../models/User');
const { APPOINTMENT_STATUS } = require('../utils/constants');
const { createNotification } = require('../services/notificationService');
const { sendEmail } = require('../services/emailService');

const bookAppointment = async (req, res) => {
  const autoApprove = process.env.AUTO_APPROVE_APPOINTMENTS === 'true';
  const appointment = await Appointment.create({
    ...req.body,
    owner: req.user._id,
    status: autoApprove ? APPOINTMENT_STATUS.APPROVED : APPOINTMENT_STATUS.PENDING
  });

  const doctor = await User.findById(appointment.doctor);
  if (doctor) {
    await createNotification({
      user: doctor._id,
      title: 'New Appointment',
      message: `Appointment booked for ${appointment.date} ${appointment.timeSlot}`,
      type: 'appointment',
      pushToken: doctor.pushToken
    });
    await sendEmail({
      to: doctor.email,
      subject: 'New Appointment',
      html: `<p>New appointment has been booked for ${appointment.date} at ${appointment.timeSlot}.</p>`
    });
  }

  res.status(201).json(appointment);
};

const listAppointments = async (req, res) => {
  const filters = {};
  if (req.user.role === 'owner') filters.owner = req.user._id;
  if (req.user.role === 'doctor') filters.doctor = req.user._id;
  if (req.query.date) filters.date = req.query.date;

  const appointments = await Appointment.find(filters)
    .populate('pet', 'name breed')
    .populate('owner', 'name phone')
    .populate('doctor', 'name');

  res.json(appointments);
};

const updateAppointmentStatus = async (req, res) => {
  const appointment = await Appointment.findByIdAndUpdate(
    req.params.id,
    { status: req.body.status, notes: req.body.notes },
    { new: true }
  ).populate('owner');

  if (appointment?.owner) {
    await createNotification({
      user: appointment.owner._id,
      title: 'Appointment Update',
      message: `Your appointment is now ${appointment.status}`,
      type: 'appointment',
      pushToken: appointment.owner.pushToken
    });
  }

  res.json(appointment);
};

const doctorToday = async (req, res) => {
  const today = dayjs().format('YYYY-MM-DD');
  const appointments = await Appointment.find({ doctor: req.user._id, date: today }).populate('pet owner');
  res.json(appointments);
};

module.exports = { bookAppointment, listAppointments, updateAppointmentStatus, doctorToday };
