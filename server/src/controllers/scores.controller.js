import { supabase } from "../config/supabase.js";

// GET all scores for user
export const getScores = async (req, res) => {
  try {
    const { data, error } = await supabase
      .from("golf_scores")
      .select("*")
      .eq("user_id", req.user.id)
      .order("played_date", { ascending: false });

    if (error) throw error;
    res.json(data);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// POST add new score (rolling 5 logic)
export const addScore = async (req, res) => {
  try {
    const { score, played_date } = req.body;

    if (!score || score < 1 || score > 45)
      return res.status(400).json({ error: "Score must be between 1 and 45" });

    if (!played_date)
      return res.status(400).json({ error: "Date is required" });

    // Get current scores count
    const { data: existing } = await supabase
      .from("golf_scores")
      .select("id, played_date")
      .eq("user_id", req.user.id)
      .order("played_date", { ascending: true });

    // If 5 scores exist, delete the oldest
    if (existing && existing.length >= 5) {
      await supabase.from("golf_scores").delete().eq("id", existing[0].id);
    }

    // Insert new score
    const { data, error } = await supabase
      .from("golf_scores")
      .insert({ user_id: req.user.id, score, played_date })
      .select()
      .single();

    if (error) throw error;
    res.status(201).json(data);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// PUT update a score
export const updateScore = async (req, res) => {
  try {
    const { id } = req.params;
    const { score, played_date } = req.body;

    if (score && (score < 1 || score > 45))
      return res.status(400).json({ error: "Score must be between 1 and 45" });

    const { data, error } = await supabase
      .from("golf_scores")
      .update({ score, played_date })
      .eq("id", id)
      .eq("user_id", req.user.id)
      .select()
      .single();

    if (error) throw error;
    res.json(data);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// DELETE a score
export const deleteScore = async (req, res) => {
  try {
    const { id } = req.params;
    const { error } = await supabase
      .from("golf_scores")
      .delete()
      .eq("id", id)
      .eq("user_id", req.user.id);

    if (error) throw error;
    res.json({ message: "Score deleted" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
