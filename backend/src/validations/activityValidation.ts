import { z } from "zod";

const optionalTrimmed = z
  .string()
  .trim()
  .transform((value) => (value.length > 0 ? value : undefined))
  .optional();

export const activityQuerySchema = z.object({
  q: optionalTrimmed,
  category: optionalTrimmed,
  area: optionalTrimmed
});
