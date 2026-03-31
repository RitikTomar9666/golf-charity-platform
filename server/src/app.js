import express from "express";
import cors from "cors";
import dotenv from "dotenv";
dotenv.config();

import scoresRouter from "./routes/scores.routes.js";
import authRouter from "./routes/auth.routes.js";
import charitiesRouter from "./routes/charities.routes.js";
import subscriptionsRouter from "./routes/subscriptions.routes.js";
import drawsRouter from "./routes/draws.routes.js";
import winnersRouter from "./routes/winners.routes.js";
import adminRouter from "./routes/admin.routes.js";
import { handleStripeWebhook } from "./webhooks/stripe.webhook.js";

const app = express();

app.post(
  "/api/webhook/stripe",
  express.raw({ type: "application/json" }),
  handleStripeWebhook,
);

app.use(
  cors({
    origin: process.env.CLIENT_URL || "http://localhost:5173",
    credentials: true,
  }),
);
app.use(express.json());

app.get("/api/health", (req, res) => res.json({ status: "OK ✅" }));
app.use("/api/scores", scoresRouter);
app.use("/api/auth", authRouter);
app.use("/api/charities", charitiesRouter);
app.use("/api/subscriptions", subscriptionsRouter);
app.use("/api/draws", drawsRouter);
app.use("/api/winners", winnersRouter);
app.use("/api/admin", adminRouter);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));

export default app;
