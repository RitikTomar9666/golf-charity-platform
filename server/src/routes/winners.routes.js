import express from "express";
import { verifyToken } from "../middleware/auth.js";
import { requireAdmin } from "../middleware/requireAdmin.js";
import {
  getMyWinnings,
  getAllWinners,
  verifyWinner,
} from "../controllers/winners.controller.js";

const router = express.Router();

router.get("/my", verifyToken, getMyWinnings);
router.get("/admin/all", verifyToken, requireAdmin, getAllWinners);
router.put("/admin/:id", verifyToken, requireAdmin, verifyWinner);

export default router;
