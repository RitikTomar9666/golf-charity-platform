import { supabase } from "../config/supabase.js";

// GET my winnings
export const getMyWinnings = async (req, res) => {
  try {
    const { data, error } = await supabase
      .from("winners")
      .select("*, draws(draw_date, draw_numbers)")
      .eq("user_id", req.user.id)
      .order("created_at", { ascending: false });

    if (error) throw error;
    res.json(data);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// GET all winners (admin)
export const getAllWinners = async (req, res) => {
  try {
    const { data, error } = await supabase
      .from("winners")
      .select("*, profiles(full_name, email), draws(draw_date)")
      .order("created_at", { ascending: false });

    if (error) throw error;
    res.json(data);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// PUT verify winner (admin)
export const verifyWinner = async (req, res) => {
  try {
    const { id } = req.params;
    const { admin_verified, payment_status } = req.body;

    const { data, error } = await supabase
      .from("winners")
      .update({ admin_verified, payment_status })
      .eq("id", id)
      .select()
      .single();

    if (error) throw error;
    res.json(data);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
