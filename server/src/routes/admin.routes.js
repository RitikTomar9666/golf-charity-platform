import express from "express";
import { verifyToken } from "../middleware/auth.js";
import { requireAdmin } from "../middleware/requireAdmin.js";
import { supabase } from "../config/supabase.js";

const router = express.Router();

// GET analytics
router.get("/analytics", verifyToken, requireAdmin, async (req, res) => {
  try {
    const { count: totalUsers } = await supabase
      .from("profiles")
      .select("*", { count: "exact", head: true });

    const { count: activeSubscribers } = await supabase
      .from("profiles")
      .select("*", { count: "exact", head: true })
      .eq("subscription_status", "active");

    const { count: totalDraws } = await supabase
      .from("draws")
      .select("*", { count: "exact", head: true });

    const { count: totalWinners } = await supabase
      .from("winners")
      .select("*", { count: "exact", head: true });

    const { data: prizeData } = await supabase
      .from("winners")
      .select("prize_amount");

    const totalPaid =
      prizeData?.reduce((sum, w) => sum + (w.prize_amount || 0), 0) || 0;

    res.json({
      totalUsers,
      activeSubscribers,
      totalDraws,
      totalWinners,
      totalPaid,
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// GET all users
router.get("/users", verifyToken, requireAdmin, async (req, res) => {
  try {
    const { data, error } = await supabase
      .from("profiles")
      .select("*")
      .order("created_at", { ascending: false });

    if (error) throw error;
    res.json(data);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// PUT update user role
router.put("/users/:id", verifyToken, requireAdmin, async (req, res) => {
  try {
    const { data, error } = await supabase
      .from("profiles")
      .update(req.body)
      .eq("id", req.params.id)
      .select()
      .single();

    if (error) throw error;
    res.json(data);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

export default router;
