import express from "express";
import { verifyToken } from "../middleware/auth.js";
import { requireAdmin } from "../middleware/requireAdmin.js";
import {
  getDraws,
  getAllDraws,
  simulateDraw,
  publishDraw,
  getPrizePool,
} from "../controllers/draws.controller.js";

const router = express.Router();

router.get("/", getDraws);
router.get("/pool", verifyToken, getPrizePool);
router.get("/admin/all", verifyToken, requireAdmin, getAllDraws);
router.post("/admin/simulate", verifyToken, requireAdmin, simulateDraw);
router.post("/admin/publish", verifyToken, requireAdmin, publishDraw);

export default router;
