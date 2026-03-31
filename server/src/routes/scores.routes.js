import express from "express";
import { verifyToken } from "../middleware/auth.js";
import {
  getScores,
  addScore,
  updateScore,
  deleteScore,
} from "../controllers/scores.controller.js";

const router = express.Router();

router.get("/", verifyToken, getScores);
router.post("/", verifyToken, addScore);
router.put("/:id", verifyToken, updateScore);
router.delete("/:id", verifyToken, deleteScore);

export default router;
