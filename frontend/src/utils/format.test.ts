import { describe, expect, it } from "vitest";
import { formatDuration } from "./format";

describe("formatDuration", () => {
  it("formats durations shorter than one hour", () => {
    expect(formatDuration(45)).toBe("45 min");
  });

  it("formats exact hour durations", () => {
    expect(formatDuration(120)).toBe("2h");
  });

  it("formats mixed hour and minute durations", () => {
    expect(formatDuration(150)).toBe("2h 30m");
  });
});
