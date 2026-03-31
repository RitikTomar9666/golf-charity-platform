import express from "express";
import { verifyToken } from "../middleware/auth.js";
import {
  createCheckout,
  getSubscription,
  cancelSubscription,
} from "../controllers/subscriptions.controller.js";

const router = express.Router();

router.post("/checkout", verifyToken, createCheckout);
router.get("/status", verifyToken, getSubscription);
router.post("/cancel", verifyToken, cancelSubscription);

export default router;
