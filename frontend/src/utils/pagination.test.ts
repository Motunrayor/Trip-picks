import { describe, expect, it } from "vitest";
import { clampPage, getPageItems, getTotalPages } from "./pagination";

describe("pagination helpers", () => {
  it("calculates at least one page", () => {
    expect(getTotalPages(0, 6)).toBe(1);
    expect(getTotalPages(13, 6)).toBe(3);
  });

  it("clamps invalid page numbers", () => {
    expect(clampPage(0, 3)).toBe(1);
    expect(clampPage(9, 3)).toBe(3);
  });

  it("returns the items for the requested page", () => {
    expect(getPageItems(["a", "b", "c", "d"], 2, 2)).toEqual(["c", "d"]);
  });
});
