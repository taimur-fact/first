const Product = require('../models/Product');
const { createPaymentIntent } = require('../services/paymentService');
const { suggestBySymptoms } = require('../services/aiService');

const listProducts = async (_req, res) => res.json(await Product.find({ isActive: true }));

const createProduct = async (req, res) => {
  const product = await Product.create(req.body);
  res.status(201).json(product);
};

const paymentIntent = async (req, res) => {
  const intent = await createPaymentIntent(req.body);
  res.json(intent);
};

const symptomChecker = async (req, res) => {
  const recommendation = suggestBySymptoms(req.body.symptoms || []);
  res.json({ recommendation });
};

module.exports = { listProducts, createProduct, paymentIntent, symptomChecker };
