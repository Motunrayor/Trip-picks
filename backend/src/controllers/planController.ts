import type { RequestHandler } from "express";
import * as planService from "../services/planService.js";
import { AppError } from "../utils/errors.js";

export const createPlan: RequestHandler = async (req, res) => {
  const plan = await planService.createPlan(req.body);
  res.status(201).json({ success: true, data: plan });
};

export const getPlan: RequestHandler = async (req, res) => {
  const plan = await planService.getPlanById(req.params.id);

  if (!plan) {
    throw new AppError("Plan not found", 404);
  }

  res.json({ success: true, data: plan });
};

export const updatePlan: RequestHandler = async (req, res) => {
  const plan = await planService.updatePlan(req.params.id, req.body);

  if (!plan) {
    throw new AppError("Plan not found", 404);
  }

  res.json({ success: true, data: plan });
};
