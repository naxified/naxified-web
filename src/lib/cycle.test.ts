import { describe, expect, it } from "vitest";
import { cycle, tabForKey } from "./cycle";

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

describe("tabForKey", () => {
  it("steps with the arrows and wraps", () => {
    expect(tabForKey(0, "ArrowRight", 3)).toBe(1);
    expect(tabForKey(2, "ArrowRight", 3)).toBe(0);
    expect(tabForKey(0, "ArrowLeft", 3)).toBe(2);
    expect(tabForKey(1, "ArrowUp", 3)).toBe(0);
    expect(tabForKey(1, "ArrowDown", 3)).toBe(2);
  });

  it("jumps to the ends with Home and End", () => {
    expect(tabForKey(2, "Home", 3)).toBe(0);
    expect(tabForKey(0, "End", 3)).toBe(2);
  });

  it("ignores every other key, and an empty row", () => {
    expect(tabForKey(1, "Enter", 3)).toBeNull();
    expect(tabForKey(1, "a", 3)).toBeNull();
    expect(tabForKey(0, "ArrowRight", 0)).toBeNull();
  });
});
