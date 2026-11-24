import { describe, expect, it } from "vitest";
import { GLIDE_TIMING, REBRAND_TIMING, constellation, dealCard, dealProgress, glideEnd, glideProgress, glideValue, rebrandTimeline } from "./partnerMotion";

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

describe("dealProgress", () => {
  it("runs from the grid's top reaching 95% of the screen to it reaching half way up", () => {
    expect(dealProgress(990, 1000)).toBe(0);
    expect(dealProgress(950, 1000)).toBe(0);
    expect(dealProgress(725, 1000)).toBeCloseTo(0.5);
    expect(dealProgress(500, 1000)).toBe(1);
    expect(dealProgress(-2000, 1000)).toBe(1);
  });
});

describe("dealCard", () => {
  it("lands the first card once the deal has begun", () => {
    expect(dealCard(0, 0, 4)).toBe(0);
    expect(dealCard(0.12, 0, 4)).toBe(1);
  });

  it("deals the others one after another, after the first has landed", () => {
    expect(dealCard(0.1, 1, 4)).toBe(0);
    const mid = [1, 2, 3].map((k) => dealCard(0.5, k, 4));
    expect(mid[0]).toBeGreaterThan(mid[1]!);
    expect(mid[1]).toBeGreaterThan(mid[2]!);
    expect(dealCard(0.3, 3, 4)).toBe(0);
  });

  it("has every card in place at the end of the deal", () => {
    for (const k of [0, 1, 2, 3, 4]) expect(dealCard(1, k, 5)).toBe(1);
    expect(dealCard(1, 1, 2)).toBe(1);
  });
});

describe("constellation", () => {
  it("spreads the faces out from the first one, each a little above or below the row", () => {
    const { stars } = constellation(9);
    expect(stars).toHaveLength(9);
    expect(stars[0]!.x).toBe(0);
    stars.forEach((star, i) => {
      expect(star.x).toBeCloseTo(i * 1.2);
      expect(star.y).toBeGreaterThanOrEqual(-0.3);
      expect(star.y).toBeLessThanOrEqual(2.1);
    });
    expect(new Set(stars.map((star) => star.y)).size).toBeGreaterThan(4);
  });

  it("knows how far each face has to travel to its place in the row", () => {
    constellation(9).stars.forEach((star, i) => {
      expect(star.x - star.dx).toBeCloseTo(i);
      expect(star.dy).toBe(star.y);
    });
  });

  it("joins each face to the next and every other face to the one after", () => {
    expect(constellation(5).links).toEqual([
      [0, 1],
      [1, 2],
      [2, 3],
      [3, 4],
      [0, 2],
      [2, 4],
    ]);
    expect(constellation(1)).toEqual({ stars: [{ x: 0, y: -0.15, dx: 0, dy: -0.15 }], links: [] });
    expect(constellation(0)).toEqual({ stars: [], links: [] });
  });
});

describe("glideEnd", () => {
  it("is when the later slider arrives", () => {
    expect(glideEnd()).toBe(Math.max(GLIDE_TIMING.valueAt + GLIDE_TIMING.valueFor, GLIDE_TIMING.clientsAt + GLIDE_TIMING.clientsFor));
    expect(glideEnd({ valueAt: 0, valueFor: 900, clientsAt: 100, clientsFor: 500 })).toBe(900);
  });
});
