import { describe, expect, it } from "vitest";
import { arcPoint, isVisible, nearestLon, parseDots, project } from "./globe";

const center = { lat: 0, lon: 0 };

describe("project", () => {
  it("puts the centre in the middle, facing the viewer", () => {
    const v = project({ lat: 0, lon: 0 }, center);
    expect(v.x).toBeCloseTo(0);
    expect(v.y).toBeCloseTo(0);
    expect(v.z).toBeCloseTo(1);
  });
  it("puts east on the right, north at the top and the far side behind", () => {
    expect(project({ lat: 0, lon: 90 }, center).x).toBeCloseTo(1);
    expect(project({ lat: 90, lon: 0 }, center).y).toBeCloseTo(1);
    expect(project({ lat: 0, lon: 180 }, center).z).toBeCloseTo(-1);
  });
  it("follows the centre", () => {
    const v = project({ lat: 23.8, lon: 90.4 }, { lat: 23.8, lon: 90.4 });
    expect(v.z).toBeCloseTo(1);
  });
});

describe("arcPoint", () => {
  const a = { lat: 0, lon: -30 };
  const b = { lat: 0, lon: 30 };
  it("starts and ends on the two points", () => {
    expect(arcPoint(a, b, 0, center, 0.3)).toEqual(expect.objectContaining({ x: expect.closeTo(-0.5) }));
    expect(arcPoint(a, b, 1, center, 0.3).x).toBeCloseTo(0.5);
  });
  it("lifts off the surface at the middle", () => {
    const mid = arcPoint(a, b, 0.5, center, 0.3);
    expect(Math.hypot(mid.x, mid.y, mid.z)).toBeCloseTo(1.3);
  });
});

describe("isVisible", () => {
  it("shows the front, hides the back unless lifted past the rim", () => {
    expect(isVisible({ x: 0, y: 0, z: 0.5 })).toBe(true);
    expect(isVisible({ x: 0.2, y: 0, z: -0.5 })).toBe(false);
    expect(isVisible({ x: 1.1, y: 0, z: -0.1 })).toBe(true);
  });
});

describe("nearestLon", () => {
  it("turns the short way round", () => {
    expect(nearestLon(170, -170)).toBe(190);
    expect(nearestLon(-170, 170)).toBe(-190);
    expect(nearestLon(0, 90)).toBe(90);
  });
});

describe("parseDots", () => {
  it("reads the encoded dots", () => {
    expect(parseDots("1.5,2;-3,4.2")).toEqual([
      { lat: 1.5, lon: 2 },
      { lat: -3, lon: 4.2 },
    ]);
  });
});
