import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { activityQuerySchema } from "./activityValidation.js";

describe("activityQuerySchema", () => {
  it("trims query params and converts empty strings to undefined", () => {
    const result = activityQuerySchema.parse({
      q: "  art  ",
      category: "",
      area: " Lekki "
    });

    assert.deepEqual(result, {
      q: "art",
      category: undefined,
      area: "Lekki"
    });
  });
});
