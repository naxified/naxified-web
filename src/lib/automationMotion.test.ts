import { describe, expect, it } from "vitest";
import { nextOnScreen, orbitPoint, traceFill, traceReached } from "./automationMotion";

describe("nextOnScreen", () => {
  it("starts with the first card on screen", () => {
    expect(nextOnScreen(-1, [false, true, true])).toBe(1);
  });

  it("moves to the next card on screen, wrapping", () => {
    expect(nextOnScreen(1, [true, true, false, true])).toBe(3);
    expect(nextOnScreen(3, [true, true, false, true])).toBe(0);
  });

  it("stays on the only card on screen", () => {
    expect(nextOnScreen(2, [false, false, true])).toBe(2);
  });

  it("returns -1 when no card is on screen", () => {
    expect(nextOnScreen(0, [false, false])).toBe(-1);
    expect(nextOnScreen(-1, [])).toBe(-1);
  });
});

describe("traceFill", () => {
  it("is 0 while the timeline is below the reading line", () => {
    expect(traceFill(800, 1000, 1000)).toBe(0);
    expect(traceFill(600, 1000, 1000)).toBe(0);
  });

  it("follows the reading line down the timeline", () => {
    expect(traceFill(100, 1000, 1000)).toBeCloseTo(0.5);
  });

  it("is 1 once the timeline's bottom has passed the reading line", () => {
    expect(traceFill(-500, 1000, 1000)).toBe(1);
  });

  it("takes its own reading line", () => {
    expect(traceFill(0, 1000, 1000, 0.25)).toBeCloseTo(0.25);
  });
});

describe("traceReached", () => {
  const stops = [0, 0.3, 0.6, 0.9];

  it("counts the stops the line has reached", () => {
    expect(traceReached(0, stops)).toBe(1);
    expect(traceReached(0.45, stops)).toBe(2);
    expect(traceReached(1, stops)).toBe(4);
  });

  it("reaches a stop exactly at it", () => {
    expect(traceReached(0.6, stops)).toBe(3);
  });
});

describe("orbitPoint", () => {
  it("puts the first tool at the top", () => {
    const point = orbitPoint(0, 4, 40);
    expect(point.x).toBeCloseTo(50);
    expect(point.y).toBeCloseTo(10);
    expect(point.angle).toBe(0);
  });

  it("spreads the tools evenly, clockwise", () => {
    const right = orbitPoint(1, 4, 40);
    expect(right.x).toBeCloseTo(90);
    expect(right.y).toBeCloseTo(50);
    expect(orbitPoint(2, 4, 40).y).toBeCloseTo(90);
  });

  it("turns the whole orbit by its start", () => {
    expect(orbitPoint(0, 3, 30, 90).x).toBeCloseTo(80);
    expect(orbitPoint(2, 3, 30, 90).angle).toBe(330);
  });
});
