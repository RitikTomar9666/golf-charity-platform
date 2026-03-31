import { stripe } from "../config/stripe.js";
import { supabase } from "../config/supabase.js";

export const handleStripeWebhook = async (req, res) => {
  const sig = req.headers["stripe-signature"];
  let event;

  try {
    event = stripe.webhooks.constructEvent(
      req.body,
      sig,
      process.env.STRIPE_WEBHOOK_SECRET,
    );
  } catch (err) {
    return res.status(400).json({ error: `Webhook error: ${err.message}` });
  }

  const session = event.data.object;

  switch (event.type) {
    case "checkout.session.completed": {
      const userId = session.metadata.supabase_id;
      const plan = session.metadata.plan;
      const endDate = new Date();
      plan === "yearly"
        ? endDate.setFullYear(endDate.getFullYear() + 1)
        : endDate.setMonth(endDate.getMonth() + 1);

      await supabase
        .from("profiles")
        .update({
          subscription_status: "active",
          subscription_plan: plan,
          subscription_end_date: endDate.toISOString(),
        })
        .eq("id", userId);
      break;
    }

    case "customer.subscription.deleted": {
      const customer = await stripe.customers.retrieve(session.customer);
      const userId = customer.metadata.supabase_id;
      await supabase
        .from("profiles")
        .update({
          subscription_status: "inactive",
        })
        .eq("id", userId);
      break;
    }

    case "invoice.payment_failed": {
      const customer = await stripe.customers.retrieve(session.customer);
      const userId = customer.metadata.supabase_id;
      await supabase
        .from("profiles")
        .update({
          subscription_status: "lapsed",
        })
        .eq("id", userId);
      break;
    }
  }

  res.json({ received: true });
};
