// The Partnership page's scene timing, kept pure so it can be tested. Each section's markup writes these moments
// (in seconds after the section is seen) as inline custom properties, and its CSS plays each part at its moment.

// two decimals: the times go into inline styles
const round = (seconds: number) => Math.round(seconds * 100) / 100;
const clamp = (value: number, min = 0, max = 1) => Math.min(max, Math.max(min, value));

// Your Brand On Everything: the rebrand. A light passes down the client's review, and each of Naxified's marks on it
// (the logo, the staging link, the sender) is swapped for the agency's as the light reaches it; each tag under the
// card is ticked just after the swap that proves it, and once the light has passed "Ready For Review" is stamped on.
export const REBRAND_TIMING = {
  /** when the light sets off from the top of the card */
  start: 0.5,
  /** how long the light takes from the top of the card to its foot */
  sweep: 1.8,
  /** how long after its swap a tag is ticked */
  tick: 0.2,
  /** pause between the last swap and the stamp */
  stampGap: 0.45,
} as const;

export type RebrandTiming = { [K in keyof typeof REBRAND_TIMING]: number };

export type RebrandTimeline = {
  /** when each swap happens */
  swaps: number[];
  /** when each swap's tag is ticked */
  ticks: number[];
  /** when the stamp comes down */
  stamp: number;
};

// `marks` is where each mark sits down the card, 0 (top) to 1 (foot).
export function rebrandTimeline(marks: readonly number[], timing: RebrandTiming = REBRAND_TIMING): RebrandTimeline {
  const swaps = marks.map((mark) => round(timing.start + clamp(mark) * timing.sweep));
  const last = swaps.length ? Math.max(...swaps) : timing.start;
  return { swaps, ticks: swaps.map((t) => round(t + timing.tick)), stamp: round(last + timing.stampGap) };
}

// Refer A Client: the earnings calculator's sliders glide once on their own, from the start of their tracks to where
// the calculator starts, the project value first and the clients a beat after, so its sums tick up live.
export const GLIDE_TIMING = {
  /** when the project value sets off, and how long it takes (ms) */
  valueAt: 250,
  valueFor: 1500,
  /** when the clients set off, and how long they take (ms) */
  clientsAt: 750,
  clientsFor: 1400,
} as const;

/** How far through its glide a slider is after `elapsed` ms (0 to 1), eased so it slows as it arrives. */
export function glideProgress(elapsed: number, delay: number, duration: number): number {
  const p = clamp((elapsed - delay) / Math.max(1, duration));
  return 1 - (1 - p) ** 3;
}

/** Where a slider stands `progress` (0 to 1) of the way from `from` to `to`, on its track's steps. */
export function glideValue(from: number, to: number, progress: number, step = 1): number {
  if (progress >= 1) return to;
  const raw = from + (to - from) * clamp(progress);
  const snapped = Math.round((raw - from) / Math.max(step, Number.EPSILON)) * step + from;
  return to >= from ? Math.min(to, Math.max(from, snapped)) : Math.max(to, Math.min(from, snapped));
}

/** When the glide is over (ms). */
export const glideEnd = (timing: { [K in keyof typeof GLIDE_TIMING]: number } = GLIDE_TIMING) =>
  Math.max(timing.valueAt + timing.valueFor, timing.clientsAt + timing.clientsFor);
