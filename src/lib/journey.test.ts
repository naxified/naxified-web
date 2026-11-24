import { describe, expect, it } from "vitest";
import {
  JOURNEY_ENTRY,
  JOURNEY_LOOP,
  LOOP_LENGTH,
  beamPath,
  feedSlot,
  journeyAt,
  journeyProgressFor,
  labelSide,
  loopPath,
  loopPoint,
  sourceY,
  seenCount,
  stageMarks,
  stationFraction,
  stationX,
} from "./journey";

const near = (value: number, expected: number) => expect(value).toBeCloseTo(expected, 3);

describe("the loop", () => {
  it("starts and ends where the leads come in, half way down the left side", () => {
    expect(loopPoint(0)).toEqual(JOURNEY_ENTRY);
    near(loopPoint(1).x, JOURNEY_ENTRY.x);
    near(loopPoint(1).y, JOURNEY_ENTRY.y);
    expect(JOURNEY_ENTRY.y).toBe((JOURNEY_LOOP.top + JOURNEY_LOOP.bottom) / 2);
  });

  it("runs up, along the top, down the right and back along the bottom", () => {
    const { left, right, top, bottom, r } = JOURNEY_LOOP;
    const width = right - left - 2 * r;
    const height = bottom - top - 2 * r;
    near(LOOP_LENGTH, 2 * width + 2 * height + 2 * Math.PI * r);
    // a quarter of the way round is on the top; three quarters, on the bottom
    expect(loopPoint(0.25).y).toBe(top);
    expect(loopPoint(0.75).y).toBe(bottom);
    // the far corner is round
    const corner = loopPoint((height / 2 + Math.PI * r + width) / LOOP_LENGTH);
    near(Math.hypot(corner.x - (right - r), corner.y - (top + r)), r);
  });

  it("draws the same loop as an SVG path", () => {
    expect(loopPath()).toBe("M330 326 V140 A44 44 0 0 1 374 96 H1132 A44 44 0 0 1 1176 140 V512 A44 44 0 0 1 1132 556 H374 A44 44 0 0 1 330 512 V326");
  });

  it("spaces the stations evenly along the top, in order round the loop", () => {
    expect([0, 1, 2, 3, 4, 5].map((k) => stationX(k, 6))).toEqual([436, 568, 700, 832, 964, 1096]);
    const fractions = [0, 1, 2, 3, 4, 5].map((k) => stationFraction(k, 6));
    fractions.forEach((fraction, k) => {
      const point = loopPoint(fraction);
      near(point.x, stationX(k, 6));
      near(point.y, JOURNEY_LOOP.top);
      if (k > 0) expect(fraction).toBeGreaterThan(fractions[k - 1]!);
    });
  });
});

describe("journeyAt", () => {
  it("waits where the leads come in until the scroll sets her off", () => {
    expect(journeyAt(0, 6)).toEqual({ stage: 0, within: 0, started: false, travel: 0, back: 0, home: false });
  });

  it("takes her to each station in turn, and rests her there while the stage runs", () => {
    const share = (1 - 0.16 - 0.04) / 6;
    for (let k = 0; k < 6; k++) {
      const arrived = journeyAt(0.04 + share * (k + 0.5), 6);
      expect(arrived.stage).toBe(k);
      near(arrived.travel, stationFraction(k, 6));
      const setOff = journeyAt(0.04 + share * (k + 0.01), 6);
      expect(setOff.travel).toBeLessThan(stationFraction(k, 6));
    }
  });

  it("brings her back round to the start at the end", () => {
    const last = journeyAt(0.84, 6);
    expect(last.stage).toBe(5);
    near(last.travel, stationFraction(5, 6));
    const half = journeyAt(0.9, 6);
    expect(half.back).toBeGreaterThan(0);
    expect(half.travel).toBeGreaterThan(stationFraction(5, 6));
    expect(journeyAt(0.97, 6)).toMatchObject({ travel: 1, home: true });
    expect(journeyAt(1, 6).home).toBe(true);
  });

  it("only ever moves her forward as the scroll goes down", () => {
    let before = -1;
    for (let p = 0; p <= 1; p += 0.002) {
      const { travel } = journeyAt(p, 6);
      expect(travel).toBeGreaterThanOrEqual(before - 1e-9);
      before = travel;
    }
  });
});

describe("a stage's marks", () => {
  const share = (1 - 0.16 - 0.04) / 6;
  const at = (stage: number, within: number) => journeyAt(0.04 + share * (stage + within), 6);

  it("fires the trigger, runs the workflows one after another, then marks it done", () => {
    expect(stageMarks(at(1, 0.1), 1, 2)).toEqual({ on: true, fired: false, lit: 0, done: false });
    expect(stageMarks(at(1, 0.25), 1, 2)).toEqual({ on: true, fired: true, lit: 0, done: false });
    expect(stageMarks(at(1, 0.4), 1, 2)).toEqual({ on: true, fired: true, lit: 1, done: false });
    expect(stageMarks(at(1, 0.6), 1, 2)).toEqual({ on: true, fired: true, lit: 2, done: false });
    expect(stageMarks(at(1, 0.9), 1, 2)).toEqual({ on: true, fired: true, lit: 2, done: true });
  });

  it("leaves the stages behind her done and the ones ahead untouched", () => {
    expect(stageMarks(at(3, 0.1), 1, 2)).toEqual({ on: false, fired: true, lit: 2, done: true });
    expect(stageMarks(at(3, 0.1), 4, 1)).toEqual({ on: false, fired: false, lit: 0, done: false });
    expect(stageMarks(journeyAt(0, 6), 0, 1)).toEqual({ on: true, fired: false, lit: 0, done: false });
    expect(stageMarks(journeyAt(0.95, 6), 5, 2)).toMatchObject({ fired: true, lit: 2, done: true });
  });

  it("sends a station's button to where its stage has run", () => {
    for (let k = 0; k < 6; k++) {
      const state = journeyAt(journeyProgressFor(k, 6), 6);
      expect(state.stage).toBe(k);
      expect(stageMarks(state, k, 2).done).toBe(true);
      expect(state.back).toBe(0);
    }
  });
});

describe("the lead's feed", () => {
  it("adds a moment as each stage is done, and one more once she is back", () => {
    expect(seenCount(journeyAt(0, 6), 6)).toBe(0);
    expect(seenCount(journeyAt(0.05, 6), 6)).toBe(0);
    expect(seenCount(journeyAt(journeyProgressFor(0, 6), 6), 6)).toBe(1);
    expect(seenCount(journeyAt(journeyProgressFor(3, 6), 6), 6)).toBe(4);
    expect(seenCount(journeyAt(0.86, 6), 6)).toBe(6);
    expect(seenCount(journeyAt(1, 6), 6)).toBe(7);
  });

  it("puts the newest on top and lets the oldest leave past four", () => {
    expect(feedSlot(2, 3)).toEqual({ slot: 0, in: true });
    expect(feedSlot(0, 3)).toEqual({ slot: 2, in: true });
    expect(feedSlot(0, 5)).toEqual({ slot: 4, in: false });
    expect(feedSlot(4, 3).in).toBe(false);
  });
});

describe("labelSide", () => {
  it("keeps the label inside the stage and off the track", () => {
    expect(labelSide({ x: 500, y: 96 })).toEqual({ flip: false, below: false });
    expect(labelSide({ x: 1176, y: 300 })).toEqual({ flip: true, below: false });
    expect(labelSide({ x: 700, y: 556 })).toEqual({ flip: false, below: true });
  });
});

describe("the sources and their beams", () => {
  it("centres the sources on where the leads come in, and bends each beam into it", () => {
    expect([0, 1, 2, 3, 4, 5].map((k) => sourceY(k, 6))).toEqual([166, 230, 294, 358, 422, 486]);
    expect(beamPath(0, 6)).toBe("M232 166 C281 166 281 326 330 326");
    expect(beamPath(5, 6).endsWith(`${JOURNEY_ENTRY.x} ${JOURNEY_ENTRY.y}`)).toBe(true);
  });
});
