import { describe, expect, it } from "vitest";
import { PROMISE_TIMING, SEAL_STAMP, promiseTimeline } from "./promiseTimeline";

describe("promiseTimeline", () => {
  const timeline = promiseTimeline(6, 5);

  it("writes the promises one after another, evenly", () => {
    expect(timeline.promises).toEqual([0.15, 0.55, 0.95, 1.35, 1.75, 2.15]);
  });

  it("signs once the last promise is written, and stamps the seal on the signature's last stroke", () => {
    expect(timeline.sign).toBe(2.85);
    expect(timeline.sign).toBeGreaterThanOrEqual(timeline.promises.at(-1)! + PROMISE_TIMING.write);
    expect(timeline.seal).toBe(3.95);
    expect(timeline.seal).toBeLessThan(timeline.sign + PROMISE_TIMING.sign);
    expect(timeline.promiseEnd).toBe(4.55);
    expect(timeline.promiseEnd - timeline.seal).toBeCloseTo(SEAL_STAMP);
  });

  it("crosses the claims out one after another, the last truth up when it ends", () => {
    expect(timeline.claims).toEqual([0, 0.7, 1.4, 2.1, 2.8]);
    expect(timeline.claimEnd).toBe(4.25);
  });

  it("copes with empty lists", () => {
    const empty = promiseTimeline(0, 0);
    expect(empty.promises).toEqual([]);
    expect(empty.claims).toEqual([]);
    expect(empty.sign).toBe(PROMISE_TIMING.start);
    expect(empty.seal).toBeGreaterThanOrEqual(empty.sign);
    expect(empty.claimEnd).toBe(0);
  });

  it("never stamps before the signature starts, even with a long overlap", () => {
    const quick = promiseTimeline(2, 1, { ...PROMISE_TIMING, sign: 0.1, stampOverlap: 1 });
    expect(quick.seal).toBe(quick.sign);
  });
});
