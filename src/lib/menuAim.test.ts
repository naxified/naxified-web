import { describe, expect, it } from "vitest";
import { headsFor } from "./menuAim";

const panel = { left: 400, top: 100, bottom: 460 };

describe("headsFor", () => {
  it("sees a diagonal move towards the panel", () => {
    expect(headsFor({ x: 200, y: 140 }, { x: 212, y: 150 }, panel)).toBe(true);
    expect(headsFor({ x: 200, y: 420 }, { x: 212, y: 410 }, panel)).toBe(true);
  });
  it("leaves a move down or up the list alone", () => {
    expect(headsFor({ x: 200, y: 140 }, { x: 200, y: 160 }, panel)).toBe(false);
    expect(headsFor({ x: 200, y: 140 }, { x: 201, y: 160 }, panel)).toBe(false);
  });
  it("leaves a move to the left alone", () => {
    expect(headsFor({ x: 200, y: 140 }, { x: 190, y: 145 }, panel)).toBe(false);
  });
  it("misses a panel the line passes above or below", () => {
    expect(headsFor({ x: 200, y: 120 }, { x: 210, y: 100 }, panel)).toBe(false);
  });
});
