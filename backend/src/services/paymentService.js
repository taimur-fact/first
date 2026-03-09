const Stripe = require('stripe');

const stripe = process.env.STRIPE_SECRET_KEY
  ? new Stripe(process.env.STRIPE_SECRET_KEY)
  : null;

const createPaymentIntent = async ({ amount, currency = 'usd' }) => {
  if (!stripe) throw new Error('Stripe not configured');
  return stripe.paymentIntents.create({ amount, currency });
};

module.exports = { createPaymentIntent };
