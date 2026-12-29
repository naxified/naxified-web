import { describe, expect, it } from "vitest";
import { easeShare, limitPull, pixelGrid, shownPart, windowTop } from "./pixelHover";

describe("easeShare", () => {
  it("is the share itself for one 60Hz frame and nothing for no time", () => {
    expect(easeShare(0.035, 1000 / 60)).toBeCloseTo(0.035);
    expect(easeShare(0.035, 0)).toBe(0);
  });
  it("covers the same ground in two half frames as in one", () => {
    const half = easeShare(0.25, 1000 / 120);
    expect(1 - (1 - half) * (1 - half)).toBeCloseTo(0.25);
  });
});

describe("pixelGrid", () => {
  it("follows the short side", () => {
    expect(pixelGrid(400, 300)).toEqual({ cell: 15, radius: 90 });
    expect(pixelGrid(862, 4599)).toEqual({ cell: 40, radius: 240 });
  });
  it("keeps the squares visible on a small picture", () => {
    expect(pixelGrid(140, 100).cell).toBe(8);
  });
});

describe("limitPull", () => {
  it("leaves a small pull nearly alone and keeps its direction", () => {
    const pull = limitPull(6, 8, 800, 800);
    expect(pull.x).toBeCloseTo(6, 1);
    expect(pull.y / pull.x).toBeCloseTo(8 / 6);
    expect(limitPull(0, 0, 300, 300)).toEqual({ x: 0, y: 0 });
  });
  it("never goes past 15% of the short side", () => {
    const pull = limitPull(-900, 0, 330, 420);
    expect(pull.x).toBeLessThan(-45);
    expect(pull.x).toBeGreaterThanOrEqual(-49.5);
  });
});

describe("windowTop", () => {
  it("centres on the pointer and stays inside the picture", () => {
    expect(windowTop(2000, 4600, 1000)).toBe(1500);
    expect(windowTop(100, 4600, 1000)).toBe(0);
    expect(windowTop(4590, 4600, 1000)).toBe(3600);
    expect(windowTop(300, 500, 500)).toBe(0);
  });
});

describe("shownPart", () => {
  it("is the whole file unless the picture is cropped", () => {
    expect(shownPart(800, 600, 400, 100, "fill", "50% 50%")).toEqual({ x: 0, y: 0, w: 800, h: 600 });
  });
  it("crops as object-fit: cover does", () => {
    expect(shownPart(800, 600, 400, 100, "cover", "50% 50%")).toEqual({ x: 0, y: 200, w: 800, h: 200 });
    expect(shownPart(800, 600, 400, 100, "cover", "50% 0%")).toEqual({ x: 0, y: 0, w: 800, h: 200 });
    expect(shownPart(800, 600, 300, 300, "cover", "100% 50%")).toEqual({ x: 200, y: 0, w: 600, h: 600 });
  });
});
