import { describe, expect, it } from "vitest";
import { nearness, sweepPoint } from "./glow";

const box = { left: 100, top: 100, width: 200, height: 100 };

describe("nearness", () => {
  it("is full inside the cell", () => {
    expect(nearness(150, 150, box, 100)).toBe(1);
    expect(nearness(100, 100, box, 100)).toBe(1);
  });
  it("fades with the distance past the edge", () => {
    expect(nearness(350, 150, box, 100)).toBeCloseTo(0.5);
    expect(nearness(400, 150, box, 100)).toBe(0);
    expect(nearness(600, 600, box, 100)).toBe(0);
  });
  it("measures a corner along the diagonal", () => {
    expect(nearness(330, 240, box, 100)).toBeCloseTo(0.5);
  });
});

describe("sweepPoint", () => {
  it("starts left of the grid and ends right of it", () => {
    expect(sweepPoint(0, 1000, 500)).toEqual({ x: -150, y: 150 });
    const end = sweepPoint(1, 1000, 500);
    expect(end.x).toBeCloseTo(1150);
    expect(end.y).toBeCloseTo(350);
  });
  it("crosses the middle halfway", () => {
    const mid = sweepPoint(0.5, 1000, 500);
    expect(mid.x).toBeCloseTo(500);
    expect(mid.y).toBeCloseTo(250);
  });
  it("holds still outside 0..1", () => {
    expect(sweepPoint(-1, 1000, 500)).toEqual(sweepPoint(0, 1000, 500));
    expect(sweepPoint(2, 1000, 500)).toEqual(sweepPoint(1, 1000, 500));
  });
});
