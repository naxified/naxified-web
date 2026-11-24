// AI Automation, "Most Leads Are Not Lost, They Are Left Waiting.": the lead board's arithmetic. The board plays a
// week of six leads twice. Without automation each lead arrives, its clock runs and it is lost; then a line sweeps
// down the board, and every lead it passes is answered by the automation. The component only measures the rows and
// writes what these functions return.
//
// `p` is where the line is, in rows: 0 above the first lead, `rows` below the last. `w` is how far the waiting has
// run, 0 to 1: the leads arrive, their clocks run, and they are lost, one after another.

export const LEAK_TIMING = {
  /** the answered week fades before the next one starts (ms) */
  fade: 600,
  /** the empty board rests before the first lead arrives */
  rest: 500,
  /** the leads arrive, wait and are lost */
  wait: 4200,
  /** every lead lost, before the line comes */
  pause: 1100,
  /** the line takes this long over each lead */
  row: 900,
  /** every lead answered, before the board starts again */
  hold: 4200,
} as const;

export type LeakTiming = { [K in keyof typeof LEAK_TIMING]: number };

export type LeakFrame = {
  /** how many times the week has started again */
  cycle: number;
  /** where the line is, in rows */
  p: number;
  /** how far the waiting has run, 0 to 1 */
  w: number;
  /** how much of the answered week shows, 1 until it fades before the next week */
  show: number;
  /** the side the board is on its way to: 0 without automation, `rows` with it */
  target: number;
};

const clamp01 = (value: number) => Math.min(1, Math.max(0, value));

/** Slow in and out, for the line's moves. */
export function easeInOut(x: number): number {
  const t = clamp01(x);
  return t < 0.5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2;
}

/** How long one week takes, from the fade to the end of the hold. */
export function leakCycleMs(rows: number, timing: LeakTiming = LEAK_TIMING): number {
  return timing.fade + timing.rest + timing.wait + timing.pause + Math.max(0, rows) * timing.row + timing.hold;
}

/** Where the board is `elapsed` ms after it started playing. The first week starts on the empty board, past the fade. */
export function leakFrame(elapsed: number, rows: number, timing: LeakTiming = LEAK_TIMING): LeakFrame {
  const length = leakCycleMs(rows, timing);
  const run = Math.max(0, elapsed) + timing.fade;
  const cycle = Math.floor(run / length);
  let t = run - cycle * length;

  if (t < timing.fade) return { cycle, p: rows, w: 1, show: 1 - t / timing.fade, target: 0 };
  t -= timing.fade;
  if (t < timing.rest) return { cycle, p: 0, w: 0, show: 1, target: 0 };
  t -= timing.rest;
  if (t < timing.wait) return { cycle, p: 0, w: t / timing.wait, show: 1, target: 0 };
  t -= timing.wait;
  if (t < timing.pause) return { cycle, p: 0, w: 1, show: 1, target: 0 };
  t -= timing.pause;
  const sweep = rows * timing.row;
  if (t < sweep) {
    const row = Math.floor(t / timing.row);
    return { cycle, p: row + easeInOut((t - row * timing.row) / timing.row), w: 1, show: 1, target: rows };
  }
  return { cycle, p: rows, w: 1, show: 1, target: rows };
}

export type LeadWait = {
  /** how far the lead has come into the board, 0 to 1 */
  arrive: number;
  /** how far its clock has run, 0 to 1 (it speeds up, like a time-lapse) */
  clock: number;
  /** whether it is gone */
  lost: boolean;
};

/** One lead while the waiting runs: they arrive one after another, then each clock runs until the lead is lost. */
export function leadWait(w: number, index: number, rows: number): LeadWait {
  const share = rows > 1 ? index / (rows - 1) : 0;
  const arriveAt = share * 0.36;
  const arrive = clamp01((w - arriveAt) / 0.12);
  const clockFrom = arriveAt + 0.08;
  const clockTo = 0.7 + share * 0.24;
  const clock = clamp01((w - clockFrom) / (clockTo - clockFrom)) ** 2;
  return { arrive, clock, lost: w >= clockTo + 0.02 };
}

/** A waiting time as the board's clock writes it: 4m, 13h 18m, 2d 6h, 9d, 8 mo. */
export function formatWait(minutes: number): string {
  const total = Math.max(0, Math.floor(minutes));
  if (total < 60) return `${total}m`;
  if (total < 1440) {
    const rest = total % 60;
    return rest ? `${Math.floor(total / 60)}h ${rest}m` : `${total / 60}h`;
  }
  if (total < 60 * 1440) {
    const hours = Math.floor((total % 1440) / 60);
    return hours ? `${Math.floor(total / 1440)}d ${hours}h` : `${Math.floor(total / 1440)}d`;
  }
  return `${Math.floor(total / 43200)} mo`;
}

export type RowBox = { top: number; height: number };

/** Where the line rests between the rows: above the first, in each gap, below the last (rows + 1 stops). */
export function leakStops(boxes: RowBox[]): number[] {
  if (!boxes.length) return [0];
  const first = boxes[0]!;
  const last = boxes.at(-1)!;
  const gap = boxes.length > 1 ? boxes[1]!.top - (first.top + first.height) : 0;
  const inner = boxes.slice(1).map((box, index) => {
    const above = boxes[index]!;
    return (above.top + above.height + box.top) / 2;
  });
  return [first.top - gap / 2, ...inner, last.top + last.height + gap / 2];
}

/** The line's height on the board for a position in rows. */
export function lineAt(p: number, stops: number[]): number {
  const last = stops.length - 1;
  if (last <= 0) return stops[0] ?? 0;
  const at = Math.min(last, Math.max(0, p));
  const index = Math.min(last - 1, Math.floor(at));
  return stops[index]! + (stops[index + 1]! - stops[index]!) * (at - index);
}

/** The position in rows for a height on the board (dragging the line), the reverse of lineAt. */
export function positionAt(y: number, stops: number[]): number {
  const last = stops.length - 1;
  if (last <= 0) return 0;
  if (y <= stops[0]!) return 0;
  if (y >= stops[last]!) return last;
  let index = 0;
  while (index < last - 1 && y > stops[index + 1]!) index += 1;
  const span = stops[index + 1]! - stops[index]!;
  return index + (span > 0 ? (y - stops[index]!) / span : 0);
}

/** How much of a row the line has passed, 0 to 1: the answered side shows above the line. */
export function revealAt(y: number, box: RowBox): number {
  return box.height > 0 ? clamp01((y - box.top) / box.height) : y >= box.top ? 1 : 0;
}

/** Glide the line from one position to another `elapsed` ms into a move that takes `duration`. */
export function glide(from: number, to: number, elapsed: number, duration: number): number {
  if (duration <= 0) return to;
  return from + (to - from) * easeInOut(elapsed / duration);
}

/** How long a move by hand takes: longer the further it goes, never slow. */
export function glideMs(from: number, to: number): number {
  return Math.round(Math.min(1400, Math.max(320, Math.abs(to - from) * 230)));
}

/**
 * Where a key moves the line, as a slider with one step per lead (null: the key does not move it). The line runs down
 * the board, so Down (and Right, Page Down) answers the next lead and Up (Left, Page Up) un-answers one; Home and End
 * go to either end.
 */
export function leakKey(p: number, key: string, rows: number): number | null {
  const here = Math.round(p * 1000) / 1000;
  if (key === "Home") return 0;
  if (key === "End") return rows;
  if (key === "ArrowDown" || key === "ArrowRight" || key === "PageDown") return Math.min(rows, Math.floor(here) + 1);
  if (key === "ArrowUp" || key === "ArrowLeft" || key === "PageUp") return Math.max(0, Math.ceil(here) - 1);
  return null;
}
