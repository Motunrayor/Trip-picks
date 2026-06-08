import type { RequestHandler } from "express";
import * as activityService from "../services/activityService.js";
import { AppError } from "../utils/errors.js";
import type { ActivityFilters } from "../services/activityService.js";

export const listActivities: RequestHandler = async (req, res) => {
  const activities = await activityService.getActivities(req.query as ActivityFilters);
  res.json({ success: true, data: activities });
};

export const getActivity: RequestHandler = async (req, res) => {
  const activity = await activityService.getActivityById(req.params.id);

  if (!activity) {
    throw new AppError("Activity not found", 404);
  }

  res.json({ success: true, data: activity });
};
