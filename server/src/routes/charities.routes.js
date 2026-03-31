import express from "express";
import { verifyToken } from "../middleware/auth.js";
import { requireAdmin } from "../middleware/requireAdmin.js";
import {
  getCharities,
  getCharity,
  selectCharity,
  addCharity,
  updateCharity,
  deleteCharity,
} from "../controllers/charities.controller.js";

const router = express.Router();

router.get("/", getCharities);
router.get("/:id", getCharity);
router.post("/select", verifyToken, selectCharity);
router.post("/admin", verifyToken, requireAdmin, addCharity);
router.put("/admin/:id", verifyToken, requireAdmin, updateCharity);
router.delete("/admin/:id", verifyToken, requireAdmin, deleteCharity);

export default router;
