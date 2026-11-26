import { describe, expect, it } from "vitest";
import { angleBetween, arcPath, dotsPath, landGrid, mapSize, parseDots, toMap, toPercent } from "./flatMap";

const world = { west: -180, east: 180, north: 90, south: -90 };

describe("toMap and toPercent", () => {
  it("measures from the top-left corner in degrees", () => {
    expect(toMap({ lat: 90, lon: -180 }, world)).toEqual({ x: 0, y: 0 });
    expect(toMap({ lat: 0, lon: 0 }, world)).toEqual({ x: 180, y: 90 });
    expect(mapSize(world)).toEqual({ width: 360, height: 180 });
  });
  it("gives shares of the map for HTML laid over it", () => {
    expect(toPercent({ lat: 0, lon: 0 }, world)).toEqual({ x: 50, y: 50 });
    expect(toPercent({ lat: -90, lon: 180 }, world)).toEqual({ x: 100, y: 100 });
  });
});

describe("angleBetween", () => {
  it("measures along the globe", () => {
    expect(angleBetween({ lat: 0, lon: 0 }, { lat: 0, lon: 90 })).toBeCloseTo(90);
    expect(angleBetween({ lat: 89, lon: 0 }, { lat: 89, lon: 180 })).toBeCloseTo(2);
  });
});

describe("landGrid", () => {
  const bounds = { west: 0, east: 10, north: 10, south: 0 };
  it("keeps grid points near land and drops the sea", () => {
    const dots = landGrid([{ lat: 10, lon: 0 }], bounds, 2, 1);
    expect(dots).toEqual([{ x: 0, y: 0 }]);
  });
  it("finds land across a bucket edge", () => {
    expect(landGrid([{ lat: 5.9, lon: 3.9 }], bounds, 2, 1)).toEqual([{ x: 2, y: 2 }]);
  });
  it("writes the dots as one path", () => {
    expect(
      dotsPath([
        { x: 1, y: 2 },
        { x: 3, y: 4 },
      ]),
    ).toBe("M1 2h0M3 4h0");
  });
});

describe("arcPath", () => {
  it("rises between the two places, at most maxLift", () => {
    expect(arcPath({ lat: 0, lon: -10 }, { lat: 0, lon: 10 }, world, 0.3, 26)).toBe("M170 90Q180 84 190 90");
    expect(arcPath({ lat: 0, lon: -150 }, { lat: 0, lon: 150 }, world, 0.3, 26)).toBe("M30 90Q180 64 330 90");
  });
});

describe("parseDots", () => {
  it("reads the stored land points", () => {
    expect(parseDots("1.5,-2;-3,4.25")).toEqual([
      { lat: 1.5, lon: -2 },
      { lat: -3, lon: 4.25 },
    ]);
  });
});
