import express from "express";
import { verifyToken } from "../middleware/auth.js";
import { getMe, updateProfile } from "../controllers/auth.controller.js";

const router = express.Router();

router.get("/me", verifyToken, getMe);
router.put("/profile", verifyToken, updateProfile);

export default router;
