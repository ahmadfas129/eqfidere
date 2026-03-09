import Stripe from 'stripe';

export const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!, {
  apiVersion: '2023-10-16',
});

export const STRIPE_PLANS = {
  starter: {
    name: 'Starter Plan',
    price: 19,
    priceId: process.env.STRIPE_STARTER_PRICE_ID || 'price_starter',
  },
  professional: {
    name: 'Professional Plan',
    price: 49,
    priceId: process.env.STRIPE_PROFESSIONAL_PRICE_ID || 'price_professional',
  },
  enterprise: {
    name: 'Enterprise Plan',
    price: 99,
    priceId: process.env.STRIPE_ENTERPRISE_PRICE_ID || 'price_enterprise',
  },
};
