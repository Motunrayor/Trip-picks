import { z } from "zod";
import { dateStringSchema } from "./common.js";

const activityIdsSchema = z.array(z.string().min(1, "Activity ID is required"));

export const createPlanSchema = z.object({
  name: z.string().trim().min(1, "Name is required"),
  date: dateStringSchema,
  notes: z.string().trim().optional(),
  activityIds: activityIdsSchema
});

export const updatePlanSchema = z
  .object({
    name: z.string().trim().min(1, "Name is required").optional(),
    date: dateStringSchema.optional(),
    notes: z.string().trim().nullable().optional(),
    activityIds: activityIdsSchema.optional()
  })
  .refine((data) => Object.keys(data).length > 0, {
    message: "At least one field is required",
    path: ["body"]
  });
