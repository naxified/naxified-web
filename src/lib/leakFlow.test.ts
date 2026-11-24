import { describe, expect, it } from "vitest";
import {
  LEAK_TIMING,
  easeInOut,
  formatWait,
  glide,
  glideMs,
  leadWait,
  leakCycleMs,
  leakFrame,
  leakKey,
  leakStops,
  lineAt,
  positionAt,
  revealAt,
} from "./leakFlow";

describe("leakFrame", () => {
  const rows = 6;
  const { rest, wait, pause, row, hold, fade } = LEAK_TIMING;
  const sweepStart = rest + wait + pause;

  it("starts on the empty board, the line above the first lead", () => {
    expect(leakFrame(0, rows)).toEqual({ cycle: 0, p: 0, w: 0, show: 1, target: 0 });
  });

  it("runs the waiting, then holds every lead lost before the line comes", () => {
    expect(leakFrame(rest + wait / 2, rows).w).toBeCloseTo(0.5);
    expect(leakFrame(rest + wait + pause / 2, rows)).toMatchObject({ p: 0, w: 1, target: 0 });
  });

  it("sweeps the line down one lead at a time, easing into each", () => {
    expect(leakFrame(sweepStart, rows)).toMatchObject({ p: 0, target: rows });
    expect(leakFrame(sweepStart + row / 2, rows).p).toBeCloseTo(0.5);
    expect(leakFrame(sweepStart + row * 2.25, rows).p).toBeLessThan(2.25);
    expect(leakFrame(sweepStart + row * 3, rows).p).toBeCloseTo(3);
  });

  it("holds every lead answered, then fades the week and starts again", () => {
    expect(leakFrame(sweepStart + rows * row + hold / 2, rows)).toMatchObject({ p: rows, show: 1, target: rows });
    const next = leakCycleMs(rows) - fade;
    expect(leakFrame(next + fade / 2, rows)).toMatchObject({ cycle: 1, p: rows, show: 0.5, target: 0 });
    expect(leakFrame(next + fade, rows)).toEqual({ cycle: 1, p: 0, w: 0, show: 1, target: 0 });
  });

  it("knows how long a week takes", () => {
    expect(leakCycleMs(rows)).toBe(fade + rest + wait + pause + rows * row + hold);
  });
});

describe("leadWait", () => {
  it("brings the leads in one after another", () => {
    expect(leadWait(0, 0, 6).arrive).toBe(0);
    expect(leadWait(0.12, 0, 6).arrive).toBe(1);
    expect(leadWait(0.12, 5, 6).arrive).toBe(0);
    expect(leadWait(0.5, 5, 6).arrive).toBe(1);
  });

  it("runs each clock faster and faster, then loses the lead, the last one last", () => {
    const early = leadWait(0.3, 0, 6).clock;
    const later = leadWait(0.5, 0, 6).clock;
    expect(early).toBeGreaterThan(0);
    expect(later - early).toBeGreaterThan(early);
    expect(leadWait(0.7, 0, 6)).toMatchObject({ clock: 1, lost: false });
    expect(leadWait(0.73, 0, 6).lost).toBe(true);
    expect(leadWait(0.9, 5, 6).lost).toBe(false);
    expect(leadWait(1, 5, 6)).toEqual({ arrive: 1, clock: 1, lost: true });
  });
});

describe("formatWait", () => {
  it("writes minutes, hours, days and months", () => {
    expect(formatWait(0)).toBe("0m");
    expect(formatWait(4.7)).toBe("4m");
    expect(formatWait(120)).toBe("2h");
    expect(formatWait(13 * 60 + 18)).toBe("13h 18m");
    expect(formatWait(2 * 1440 + 6 * 60)).toBe("2d 6h");
    expect(formatWait(9 * 1440)).toBe("9d");
    expect(formatWait(8 * 43200)).toBe("8 mo");
  });
});

describe("the line on the board", () => {
  // six rows of 80px with 10px between them, from 20px down
  const boxes = Array.from({ length: 6 }, (_, index) => ({ top: 20 + index * 90, height: 80 }));
  const stops = leakStops(boxes);

  it("rests above the first row, in each gap and below the last", () => {
    expect(stops).toEqual([15, 105, 195, 285, 375, 465, 555]);
    expect(leakStops([])).toEqual([0]);
  });

  it("moves between the stops, and back from a height to a position", () => {
    expect(lineAt(0, stops)).toBe(15);
    expect(lineAt(1.5, stops)).toBe(150);
    expect(lineAt(6, stops)).toBe(555);
    expect(lineAt(9, stops)).toBe(555);
    expect(positionAt(150, stops)).toBeCloseTo(1.5);
    expect(positionAt(-40, stops)).toBe(0);
    expect(positionAt(900, stops)).toBe(6);
    for (const p of [0, 0.25, 2.5, 5.9]) expect(positionAt(lineAt(p, stops), stops)).toBeCloseTo(p);
  });

  it("answers the part of a row the line has passed", () => {
    expect(revealAt(lineAt(0, stops), boxes[0]!)).toBe(0);
    expect(revealAt(60, boxes[0]!)).toBe(0.5);
    expect(revealAt(lineAt(1, stops), boxes[0]!)).toBe(1);
    expect(revealAt(lineAt(1, stops), boxes[1]!)).toBe(0);
  });
});

describe("moving the line by hand", () => {
  it("glides with an ease, in a time that grows with the distance", () => {
    expect(glide(0, 6, 0, 1000)).toBe(0);
    expect(glide(0, 6, 500, 1000)).toBeCloseTo(3);
    expect(glide(0, 6, 1200, 1000)).toBe(6);
    expect(glide(2, 4, 10, 0)).toBe(4);
    expect(glideMs(0, 0.5)).toBe(320);
    expect(glideMs(0, 6)).toBe(1380);
    expect(glideMs(6, 0)).toBe(glideMs(0, 6));
    expect(easeInOut(-1)).toBe(0);
    expect(easeInOut(2)).toBe(1);
  });

  it("steps one lead per arrow key, down answering the next one", () => {
    expect(leakKey(0, "ArrowDown", 6)).toBe(1);
    expect(leakKey(2.4, "ArrowRight", 6)).toBe(3);
    expect(leakKey(6, "ArrowDown", 6)).toBe(6);
    expect(leakKey(2.4, "ArrowUp", 6)).toBe(2);
    expect(leakKey(3, "ArrowLeft", 6)).toBe(2);
    expect(leakKey(0, "PageUp", 6)).toBe(0);
    expect(leakKey(3, "Home", 6)).toBe(0);
    expect(leakKey(3, "End", 6)).toBe(6);
    expect(leakKey(3, "Enter", 6)).toBeNull();
  });
});
