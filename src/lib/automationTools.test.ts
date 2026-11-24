import { describe, expect, it } from "vitest";
import { beamPath, groupEntrance, groupShare, hubProgress, spinRate } from "./automationMotion";

// The AI Automation tools section's group cards, brought in with the scroll (the maths in automationMotion.ts).

describe("hubProgress", () => {
  it("is 0 while the hub is low on the screen and 1 once it has risen to 55% of it", () => {
    expect(hubProgress(1200, 1000)).toBe(0);
    expect(hubProgress(950, 1000)).toBe(0);
    expect(hubProgress(550, 1000)).toBe(1);
    expect(hubProgress(-300, 1000)).toBe(1);
  });

  it("follows the hub in between", () => {
    expect(hubProgress(750, 1000)).toBeCloseTo(0.5);
  });
});

describe("groupShare", () => {
  it("brings the cards in one after another, overlapping", () => {
    expect(groupShare(0.2, 0, 4)).toBeCloseTo(0.5);
    expect(groupShare(0.2, 1, 4)).toBeCloseTo(0);
    expect(groupShare(0.5, 1, 4)).toBeCloseTo(0.75);
    expect(groupShare(0.5, 3, 4)).toBe(0);
  });

  it("has every card in at the end, and the only card taking the whole way", () => {
    for (let order = 0; order < 4; order += 1) expect(groupShare(1, order, 4)).toBe(1);
    expect(groupShare(0.5, 0, 1, 1)).toBeCloseTo(0.5);
  });
});

describe("groupEntrance", () => {
  it("shows nothing before the card's turn", () => {
    const start = groupEntrance(0, 3);
    expect(start).toEqual({ beam: 0, glow: 0, card: 0, ticks: [0, 0, 0], note: 0 });
  });

  it("draws the beam before the card comes out, then ticks the tools in order", () => {
    const early = groupEntrance(0.3, 3);
    expect(early.beam).toBeGreaterThan(0.9);
    expect(early.glow).toBe(1);
    expect(early.card).toBeLessThan(0.1);
    const later = groupEntrance(0.62, 3);
    expect(later.card).toBeGreaterThan(0.8);
    expect(later.ticks[0]).toBeGreaterThan(later.ticks[1]!);
    expect(later.ticks[1]).toBeGreaterThanOrEqual(later.ticks[2]!);
    expect(later.note).toBe(0);
  });

  it("stands whole with the beam gone at the end", () => {
    expect(groupEntrance(1, 4)).toEqual({ beam: 1, glow: 0, card: 1, ticks: [1, 1, 1, 1], note: 1 });
  });
});

describe("beamPath", () => {
  it("curves from the hub to the card, leaving and arriving level", () => {
    expect(beamPath({ x: 900, y: 300 }, { x: 500, y: 100 })).toBe("M900.0 300.0 C700.0 300.0 700.0 100.0 500.0 100.0");
  });
});

describe("spinRate", () => {
  it("starts from a standstill and spins up past the orbits' own speed", () => {
    expect(spinRate(0)).toBe(0);
    expect(spinRate(600)).toBeCloseTo(9);
    expect(spinRate(300)).toBeGreaterThan(0);
  });

  it("eases back to the orbits' own speed and stays there", () => {
    expect(spinRate(1800)).toBeGreaterThan(1);
    expect(spinRate(1800)).toBeLessThan(9);
    expect(spinRate(3000)).toBe(1);
    expect(spinRate(60_000)).toBe(1);
  });
});
