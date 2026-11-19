import { describe, expect, it } from "vitest";
import { cycle } from "./cycle";

describe("cycle", () => {
  it("moves forward and back", () => {
    expect(cycle(2, 1, 7)).toBe(3);
    expect(cycle(2, -1, 7)).toBe(1);
  });

  it("wraps at both ends", () => {
    expect(cycle(6, 1, 7)).toBe(0);
    expect(cycle(0, -1, 7)).toBe(6);
  });

  it("survives steps larger than the list", () => {
    expect(cycle(1, -9, 5)).toBe(2);
  });

  it("returns 0 for an empty list instead of NaN", () => {
    expect(cycle(0, 1, 0)).toBe(0);
  });
});
