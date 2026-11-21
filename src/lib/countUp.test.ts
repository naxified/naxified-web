import { describe, expect, it } from "vitest";
import { countValue } from "./countUp";

describe("countValue", () => {
  it("starts at from and lands exactly on to", () => {
    expect(countValue(0, 250, 0)).toBe(0);
    expect(countValue(0, 250, 1)).toBe(250);
    expect(countValue(2000, 2020, 1)).toBe(2020);
  });
  it("clamps progress outside 0..1", () => {
    expect(countValue(0, 6, -1)).toBe(0);
    expect(countValue(0, 6, 3)).toBe(6);
  });
  it("eases out: most of the count comes early, in whole numbers", () => {
    expect(countValue(0, 100, 0.5)).toBe(88);
    expect(Number.isInteger(countValue(0, 130, 0.37))).toBe(true);
  });
});
