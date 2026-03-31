import { supabase } from "../config/supabase.js";

export const requireAdmin = async (req, res, next) => {
  const { data: profile } = await supabase
    .from("profiles")
    .select("role")
    .eq("id", req.user.id)
    .single();

  if (profile?.role !== "admin")
    return res.status(403).json({ error: "Admins only" });
  next();
};
