const User = require('../models/User');
const generateToken = require('../utils/generateToken');

const register = async (req, res) => {
  const user = await User.create(req.body);
  const token = generateToken(user);
  res.status(201).json({ user: { id: user._id, name: user.name, email: user.email, role: user.role }, token });
};

const login = async (req, res) => {
  const { email, password, pushToken } = req.body;
  const user = await User.findOne({ email }).select('+password');
  if (!user || !(await user.comparePassword(password))) {
    return res.status(400).json({ message: 'Invalid credentials' });
  }

  user.pushToken = pushToken || user.pushToken;
  await user.save();

  const token = generateToken(user);
  res.json({ user: { id: user._id, name: user.name, email: user.email, role: user.role }, token });
};

const profile = async (req, res) => {
  res.json(req.user);
};

module.exports = { register, login, profile };
