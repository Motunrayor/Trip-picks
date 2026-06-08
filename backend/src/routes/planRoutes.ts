import { Router } from "express";
import { createPlan, getPlan, updatePlan } from "../controllers/planController.js";
import { validate } from "../middleware/validate.js";
import { asyncHandler } from "../utils/asyncHandler.js";
import { idParamSchema } from "../validations/common.js";
import { createPlanSchema, updatePlanSchema } from "../validations/planValidation.js";

export const planRouter = Router();

planRouter.post("/", validate({ body: createPlanSchema }), asyncHandler(createPlan));
planRouter.get("/:id", validate({ params: idParamSchema }), asyncHandler(getPlan));
planRouter.patch(
  "/:id",
  validate({ params: idParamSchema, body: updatePlanSchema }),
  asyncHandler(updatePlan)
);
