import { describe, expect, it } from "vitest";
import { GLIDE_TIMING, REBRAND_TIMING, glideEnd, glideProgress, glideValue, rebrandTimeline } from "./partnerMotion";

describe("rebrandTimeline", () => {
  it("swaps each mark as the light reaches it", () => {
    const { swaps } = rebrandTimeline([0, 0.5, 1]);
    expect(swaps).toEqual([REBRAND_TIMING.start, REBRAND_TIMING.start + REBRAND_TIMING.sweep / 2, REBRAND_TIMING.start + REBRAND_TIMING.sweep]);
  });

  it("ticks each tag just after its swap", () => {
    const { swaps, ticks } = rebrandTimeline([0.1, 0.9]);
    ticks.forEach((tick, i) => expect(tick).toBeCloseTo(swaps[i]! + REBRAND_TIMING.tick));
  });

  it("stamps the review once the last mark is swapped, whatever their order", () => {
    const { swaps, stamp } = rebrandTimeline([0.9, 0.2]);
    expect(stamp).toBeCloseTo(swaps[0]! + REBRAND_TIMING.stampGap);
    expect(stamp).toBeGreaterThan(Math.max(...swaps));
  });

  it("keeps marks on the card and rounds to two decimals", () => {
    const timing = { start: 0.333, sweep: 1, tick: 0.1, stampGap: 0.2 };
    const { swaps } = rebrandTimeline([-1, 2, 0.5], timing);
    expect(swaps).toEqual([0.33, 1.33, 0.83]);
  });

  it("stamps at the start with no marks", () => {
    const empty = rebrandTimeline([]);
    expect(empty.swaps).toEqual([]);
    expect(empty.ticks).toEqual([]);
    expect(empty.stamp).toBeCloseTo(REBRAND_TIMING.start + REBRAND_TIMING.stampGap);
  });
});

describe("glideProgress", () => {
  it("waits for its delay, then eases out to 1", () => {
    expect(glideProgress(100, 250, 1000)).toBe(0);
    expect(glideProgress(750, 250, 1000)).toBeCloseTo(0.875);
    expect(glideProgress(1250, 250, 1000)).toBe(1);
    expect(glideProgress(9000, 250, 1000)).toBe(1);
  });
});

describe("glideValue", () => {
  it("stands on the track's steps between its ends", () => {
    expect(glideValue(1000, 6000, 0, 500)).toBe(1000);
    expect(glideValue(1000, 6000, 0.33, 500)).toBe(2500);
    expect(glideValue(1, 6, 0.5)).toBe(4);
  });

  it("always lands exactly where it is going", () => {
    expect(glideValue(1000, 6000, 1, 500)).toBe(6000);
    expect(glideValue(1, 7.3, 1, 1)).toBe(7.3);
    expect(glideValue(1, 7.3, 0.999, 1)).toBeLessThanOrEqual(7.3);
  });

  it("glides down as well as up", () => {
    expect(glideValue(10, 2, 0.5, 2)).toBe(6);
    expect(glideValue(10, 2, 1, 2)).toBe(2);
  });
});

describe("glideEnd", () => {
  it("is when the later slider arrives", () => {
    expect(glideEnd()).toBe(Math.max(GLIDE_TIMING.valueAt + GLIDE_TIMING.valueFor, GLIDE_TIMING.clientsAt + GLIDE_TIMING.clientsFor));
    expect(glideEnd({ valueAt: 0, valueFor: 900, clientsAt: 100, clientsFor: 500 })).toBe(900);
  });
});
