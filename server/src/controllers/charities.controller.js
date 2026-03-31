import { supabase } from "../config/supabase.js";

// GET all charities (public)
export const getCharities = async (req, res) => {
  try {
    const { data, error } = await supabase
      .from("charities")
      .select("*")
      .eq("is_active", true)
      .order("is_featured", { ascending: false });

    if (error) throw error;
    res.json(data);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// GET single charity
export const getCharity = async (req, res) => {
  try {
    const { data, error } = await supabase
      .from("charities")
      .select("*")
      .eq("id", req.params.id)
      .single();

    if (error) throw error;
    res.json(data);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// POST select charity for user
export const selectCharity = async (req, res) => {
  try {
    const { charity_id, contribution_percent } = req.body;

    if (contribution_percent < 10)
      return res.status(400).json({ error: "Minimum contribution is 10%" });

    const { data, error } = await supabase
      .from("profiles")
      .update({
        selected_charity_id: charity_id,
        charity_contribution_percent: contribution_percent || 10,
      })
      .eq("id", req.user.id)
      .select()
      .single();

    if (error) throw error;
    res.json(data);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// ADMIN — add charity
export const addCharity = async (req, res) => {
  try {
    const { name, description, image_url, is_featured } = req.body;
    const { data, error } = await supabase
      .from("charities")
      .insert({
        name,
        description,
        image_url,
        is_featured: is_featured || false,
      })
      .select()
      .single();

    if (error) throw error;
    res.status(201).json(data);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// ADMIN — update charity
export const updateCharity = async (req, res) => {
  try {
    const { data, error } = await supabase
      .from("charities")
      .update(req.body)
      .eq("id", req.params.id)
      .select()
      .single();

    if (error) throw error;
    res.json(data);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// ADMIN — delete charity
export const deleteCharity = async (req, res) => {
  try {
    const { error } = await supabase
      .from("charities")
      .update({ is_active: false })
      .eq("id", req.params.id);

    if (error) throw error;
    res.json({ message: "Charity deactivated" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
