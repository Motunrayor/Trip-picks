import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { createPlanSchema, updatePlanSchema } from "./planValidation.js";

describe("createPlanSchema", () => {
  it("accepts a valid plan payload and trims fields", () => {
    const result = createPlanSchema.parse({
      name: "  Saturday in Lagos  ",
      date: "2026-06-20",
      notes: " Keep the evening flexible. ",
      activityIds: ["act_001", "act_003"]
    });

    assert.equal(result.name, "Saturday in Lagos");
    assert.equal(result.notes, "Keep the evening flexible.");
    assert.deepEqual(result.activityIds, ["act_001", "act_003"]);
  });

  it("rejects missing required fields", () => {
    const result = createPlanSchema.safeParse({
      name: "",
      date: "",
      activityIds: []
    });

    assert.equal(result.success, false);
    assert.ok(result.error.issues.some((issue) => issue.path.join(".") === "name" && issue.message === "Name is required"));
    assert.ok(result.error.issues.some((issue) => issue.path.join(".") === "date" && issue.message === "Date is required"));
  });

  it("rejects impossible calendar dates", () => {
    const result = createPlanSchema.safeParse({
      name: "Bad date",
      date: "2026-02-31",
      activityIds: ["act_001"]
    });

    assert.equal(result.success, false);
    assert.equal(result.error.issues[0].message, "Date must be valid");
  });
});

describe("updatePlanSchema", () => {
  it("rejects an empty update body", () => {
    const result = updatePlanSchema.safeParse({});

    assert.equal(result.success, false);
    assert.equal(result.error.issues[0].message, "At least one field is required");
  });

  it("allows partial plan updates", () => {
    const result = updatePlanSchema.parse({
      name: " Updated plan ",
      activityIds: ["act_007"]
    });

    assert.deepEqual(result, {
      name: "Updated plan",
      activityIds: ["act_007"]
    });
  });
});
