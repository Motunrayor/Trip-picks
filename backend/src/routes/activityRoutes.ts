import { Router } from "express";
import { getActivity, listActivities } from "../controllers/activityController.js";
import { asyncHandler } from "../utils/asyncHandler.js";
import { validate } from "../middleware/validate.js";
import { idParamSchema } from "../validations/common.js";
import { activityQuerySchema } from "../validations/activityValidation.js";

export const activityRouter = Router();

activityRouter.get("/", validate({ query: activityQuerySchema }), asyncHandler(listActivities));
activityRouter.get("/:id", validate({ params: idParamSchema }), asyncHandler(getActivity));
