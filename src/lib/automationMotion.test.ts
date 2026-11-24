import { describe, expect, it } from "vitest";
import { fanFrom, nextOnScreen, orbitPoint, traceFill, traceReached } from "./automationMotion";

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

describe("fanFrom", () => {
  it("brings the cards at the edges in from their own side, turned that way", () => {
    const left = fanFrom(100, 0, 1000);
    const right = fanFrom(900, 0, 1000);
    expect(left.dx).toBeCloseTo(-128);
    expect(left.rot).toBeCloseTo(-5.6);
    expect(right.dx).toBeCloseTo(128);
    expect(right.rot).toBeCloseTo(5.6);
    expect(left.dy).toBeCloseTo(right.dy);
  });

  it("raises a middle card almost straight up, from below", () => {
    const middle = fanFrom(500, 0, 1000);
    expect(middle.dx).toBeCloseTo(0);
    expect(middle.rot).toBeCloseTo(0);
    expect(middle.dy).toBe(90);
  });

  it("comes from further below the further out a card sits, and never past the reach", () => {
    expect(fanFrom(950, 0, 1000).dy).toBeGreaterThan(fanFrom(600, 0, 1000).dy);
    expect(fanFrom(5000, 0, 1000, 200)).toEqual({ dx: 200, dy: 130, rot: 7 });
    expect(fanFrom(10, 0, 0).dx).toBeLessThanOrEqual(160);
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

  it("marks the stops the line has reached", () => {
    expect(traceReached(0, stops)).toEqual([true, false, false, false]);
    expect(traceReached(0.45, stops)).toEqual([true, true, false, false]);
    expect(traceReached(1, stops)).toEqual([true, true, true, true]);
  });

  it("reaches a stop exactly at it, whatever the order", () => {
    expect(traceReached(0.6, [0.9, 0.6, 0.3])).toEqual([false, true, true]);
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
