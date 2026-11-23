import { describe, expect, it } from "vitest";
import { REPORT_TIMING, reportBusWire, reportSchedule, reportWire, roundedPath } from "./reportFlow";

const ROWS = [{ from: [0, 2] }, { from: [1, 3] }, { from: [1, 3] }, { from: [4] }, { from: [] }, { from: [] }];

describe("reportSchedule", () => {
  const plan = reportSchedule(ROWS, 5);

  it("sends the tools in turn, one wire per question each answers", () => {
    expect(plan.tools).toEqual([1, 1.9, 2.8, 3.7, 4.6]);
    expect(plan.traces.map((trace) => [trace.tool, trace.row])).toEqual([
      [0, 0],
      [1, 1],
      [1, 2],
      [2, 0],
      [3, 1],
      [3, 2],
      [4, 3],
    ]);
    expect(plan.traces[0]).toEqual({ tool: 0, row: 0, at: 1, arrive: 1.75 });
  });

  it("shows a raw figure when its first data lands and bumps it when the rest does", () => {
    expect(plan.rows[0]).toMatchObject({ chip: 1.75, bump: 3.55 });
    expect(plan.rows[3]).toMatchObject({ chip: 5.35, bump: null });
    expect(plan.rows[4]).toMatchObject({ chip: null, bump: null });
  });

  it("writes an answer only once all its data is in and its figure has been seen", () => {
    expect(plan.rows[0]!.write).toBe(3.75);
    // one source: the figure still stays long enough to be read
    expect(plan.rows[3]!.write).toBe(5.95);
  });

  it("writes the answers in order, the team's own two after the rest", () => {
    const writes = plan.rows.map((row) => row.write);
    expect(writes).toEqual([3.75, 4.65, 4.8, 5.95, 6.7, 7.45]);
    for (let index = 1; index < writes.length; index++) expect(writes[index]).toBeGreaterThan(writes[index - 1]!);
  });

  it("prints the questions in turn before any data arrives", () => {
    expect(plan.rows.map((row) => row.head)).toEqual([0.2, 0.29, 0.38, 0.47, 0.56, 0.65]);
    expect(Math.max(...plan.rows.map((row) => row.head))).toBeLessThan(plan.traces[0]!.arrive);
  });

  it("folds the corner after the last answer, then stamps it", () => {
    expect(plan.fold).toBeCloseTo(7.45 + REPORT_TIMING.write, 6);
    expect(plan.stamp).toBe(8.8);
    expect(plan.end).toBe(9.4);
  });

  it("copes with a report that has no data at all", () => {
    const own = reportSchedule([{ from: [] }], 0);
    expect(own.tools).toEqual([]);
    expect(own.rows[0]).toEqual({ head: 0.2, chip: null, bump: null, write: 1.75 });
  });
});

describe("roundedPath", () => {
  it("rounds a corner with the given radius", () => {
    expect(
      roundedPath(
        [
          { x: 0, y: 0 },
          { x: 20, y: 0 },
          { x: 20, y: 20 },
        ],
        6,
      ),
    ).toBe("M0 0 L14 0 Q20 0 20 6 L20 20");
  });

  it("holds the radius to half the shorter segment", () => {
    expect(
      roundedPath(
        [
          { x: 0, y: 0 },
          { x: 4, y: 0 },
          { x: 4, y: 20 },
        ],
        6,
      ),
    ).toBe("M0 0 L2 0 Q4 0 4 2 L4 20");
  });

  it("passes a zero-length step straight through", () => {
    expect(
      roundedPath(
        [
          { x: 0, y: 0 },
          { x: 10, y: 0 },
          { x: 10, y: 0 },
          { x: 20, y: 0 },
        ],
        6,
      ),
    ).toBe("M0 0 L10 0 L10 0 L20 0");
  });

  it("draws nothing for no points and a dot for one", () => {
    expect(roundedPath([], 6)).toBe("");
    expect(roundedPath([{ x: 3, y: 4 }], 6)).toBe("M3 4");
  });
});

describe("reportWire", () => {
  it("leaves the logo, runs along the tool's rule, crosses the gutter and drops into the figure", () => {
    const wire = reportWire({ right: 78, centerY: 240 }, 203, 514, 188, { left: 924, centerY: 220 }, 914);
    expect(wire).toEqual([
      { x: 78, y: 240 },
      { x: 85, y: 240 },
      { x: 85, y: 203 },
      { x: 514, y: 203 },
      { x: 514, y: 188 },
      { x: 914, y: 188 },
      { x: 914, y: 220 },
      { x: 924, y: 220 },
    ]);
  });
});

describe("reportBusWire", () => {
  it("leaves the logo to the left, runs down the shared margin and drops into the figure", () => {
    expect(reportBusWire({ left: 24, centerY: 300 }, 12, 820, { left: 62, centerY: 880 }, 56)).toEqual([
      { x: 24, y: 300 },
      { x: 12, y: 300 },
      { x: 12, y: 820 },
      { x: 56, y: 820 },
      { x: 56, y: 880 },
      { x: 62, y: 880 },
    ]);
  });
});
