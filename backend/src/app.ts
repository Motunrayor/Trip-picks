import cors from "cors";
import dotenv from "dotenv";
import express from "express";
import morgan from "morgan";
import { activityRouter } from "./routes/activityRoutes.js";
import { planRouter } from "./routes/planRoutes.js";
import { errorHandler } from "./middleware/errorHandler.js";
import { notFound } from "./middleware/notFound.js";

dotenv.config();

export const app = express();

app.use(
  cors({
    origin: process.env.FRONTEND_URL ?? "http://localhost:5173"
  })
);
app.use(express.json());
app.use(morgan("dev"));

app.get("/health", (_req, res) => {
  res.json({ success: true, message: "Trip Picks API is healthy" });
});

app.use("/activities", activityRouter);
app.use("/plans", planRouter);

app.use(notFound);
app.use(errorHandler);
