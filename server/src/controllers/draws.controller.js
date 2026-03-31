import { supabase } from "../config/supabase.js";
import { runDraw } from "../services/drawEngine.service.js";
import {
  calculatePrizePool,
  distributePrizes,
} from "../services/prizePool.service.js";

export const getDraws = async (req, res) => {
  try {
    const { data, error } = await supabase
      .from("draws")
      .select("*")
      .eq("status", "published")
      .order("draw_date", { ascending: false });

    if (error) throw error;
    res.json(data);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

export const getAllDraws = async (req, res) => {
  try {
    const { data, error } = await supabase
      .from("draws")
      .select("*")
      .order("draw_date", { ascending: false });

    if (error) throw error;
    res.json(data);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

export const simulateDraw = async (req, res) => {
  try {
    const { draw_type = "random" } = req.body;
    const { drawNumbers, entries, winners } = await runDraw(draw_type);
    const poolData = await calculatePrizePool();
    const distributed = distributePrizes(poolData, winners);

    res.json({
      drawNumbers,
      totalEntries: entries.length,
      winners: distributed,
      poolData,
      simulated: true,
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

export const publishDraw = async (req, res) => {
  try {
    const { draw_type = "random", draw_date } = req.body;
    const { drawNumbers, entries, winners } = await runDraw(draw_type);
    const poolData = await calculatePrizePool();
    const distributed = distributePrizes(poolData, winners);

    const { data: draw, error: drawError } = await supabase
      .from("draws")
      .insert({
        draw_date: draw_date || new Date().toISOString().split("T")[0],
        draw_numbers: drawNumbers,
        draw_type,
        status: "published",
        jackpot_amount: poolData.jackpot,
        pool_4match: poolData.pool4Match,
        pool_3match: poolData.pool3Match,
      })
      .select()
      .single();

    if (drawError) throw drawError;

    if (entries.length > 0) {
      await supabase
        .from("draw_entries")
        .insert(entries.map((e) => ({ ...e, draw_id: draw.id })));
    }

    if (distributed.length > 0) {
      await supabase.from("winners").insert(
        distributed.map((w) => ({
          draw_id: draw.id,
          user_id: w.user_id,
          match_type: w.match_type,
          prize_amount: w.prize_amount,
          payment_status: "pending",
        })),
      );
    }

    res.json({ draw, entries: entries.length, winners: distributed });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

export const getPrizePool = async (req, res) => {
  try {
    const poolData = await calculatePrizePool();
    res.json(poolData);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
