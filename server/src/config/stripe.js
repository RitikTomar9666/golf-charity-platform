import Stripe from "stripe";
import dotenv from "dotenv";
dotenv.config();

export const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);

export const PLANS = {
  monthly: {
    name: "Monthly Plan",
    amount: 1000, // £10.00
    interval: "month",
    priceId: process.env.STRIPE_MONTHLY_PRICE_ID,
  },
  yearly: {
    name: "Yearly Plan",
    amount: 9600, // £96.00 (£8/month)
    interval: "year",
    priceId: process.env.STRIPE_YEARLY_PRICE_ID,
  },
};
