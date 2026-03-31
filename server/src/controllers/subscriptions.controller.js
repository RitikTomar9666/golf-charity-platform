import { stripe, PLANS } from "../config/stripe.js";
import { supabase } from "../config/supabase.js";

export const createCheckout = async (req, res) => {
  try {
    const { plan } = req.body;
    if (!["monthly", "yearly"].includes(plan))
      return res.status(400).json({ error: "Invalid plan" });

    const { data: profile } = await supabase
      .from("profiles")
      .select("*")
      .eq("id", req.user.id)
      .single();

    let customerId = profile.stripe_customer_id;

    if (!customerId) {
      const customer = await stripe.customers.create({
        email: req.user.email,
        name: profile.full_name,
        metadata: { supabase_id: req.user.id },
      });
      customerId = customer.id;
      await supabase
        .from("profiles")
        .update({ stripe_customer_id: customerId })
        .eq("id", req.user.id);
    }

    const session = await stripe.checkout.sessions.create({
      customer: customerId,
      mode: "subscription",
      payment_method_types: ["card"],
      line_items: [{ price: PLANS[plan].priceId, quantity: 1 }],
      success_url: `${process.env.CLIENT_URL}/dashboard?success=true`,
      cancel_url: `${process.env.CLIENT_URL}/subscribe?cancelled=true`,
      metadata: { supabase_id: req.user.id, plan },
    });

    res.json({ url: session.url });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

export const getSubscription = async (req, res) => {
  try {
    const { data: profile } = await supabase
      .from("profiles")
      .select(
        "subscription_status, subscription_plan, subscription_end_date, stripe_customer_id",
      )
      .eq("id", req.user.id)
      .single();

    res.json(profile);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

export const cancelSubscription = async (req, res) => {
  try {
    const { data: profile } = await supabase
      .from("profiles")
      .select("stripe_customer_id")
      .eq("id", req.user.id)
      .single();

    if (!profile.stripe_customer_id)
      return res.status(400).json({ error: "No active subscription" });

    const subscriptions = await stripe.subscriptions.list({
      customer: profile.stripe_customer_id,
      status: "active",
    });

    if (subscriptions.data.length === 0)
      return res.status(400).json({ error: "No active subscription found" });

    await stripe.subscriptions.update(subscriptions.data[0].id, {
      cancel_at_period_end: true,
    });

    res.json({ message: "Subscription will cancel at period end" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
