// SEO & AEO, "What We Promise, And What Nobody Can.": when each part of the two cards plays, in seconds after the
// card's list scrolls into view. The component writes them as `--t` and the CSS adds each part's own small offset.
//
// The promise card is written like a contract: one promise after another (its divider, its tick and its line of
// ink), then the signature field, then the seal comes down as the signature's flourish ends. The other card crosses
// its claims out one after another; on a desktop it waits `claimLead` in CSS so it answers the first promises.
export const PROMISE_TIMING = {
  /** when the first promise starts */
  start: 0.15,
  /** between one promise and the next */
  row: 0.4,
  /** how long one promise takes to write (divider, tick, ink) */
  write: 0.65,
  /** pause between the last promise and the signature field */
  signGap: 0.05,
  /** how long the signature field takes (line, signature, date) */
  sign: 1.65,
  /** the seal starts this long before the signature ends, so it lands as the flourish is drawn */
  stampOverlap: 0.55,
  /** between one crossed-out claim and the next */
  claimRow: 0.7,
  /** how long one claim takes (it rises, is struck through, its tick turns to a cross, its truth comes up) */
  claim: 1.45,
} as const;

export type PromiseTiming = { [K in keyof typeof PROMISE_TIMING]: number };

export type PromiseTimeline = {
  /** when each promise starts */
  promises: number[];
  /** when the signature field starts */
  sign: number;
  /** when the seal starts to come down */
  seal: number;
  /** when the seal has landed and the card is finished */
  promiseEnd: number;
  /** when each claim starts (before the desktop lead) */
  claims: number[];
  /** when the last claim's truth is fully up (before the desktop lead) */
  claimEnd: number;
};

// two decimals: the times go into inline styles
const round = (seconds: number) => Math.round(seconds * 100) / 100;

/** How long the seal takes to come down and settle (the CSS stamp animation's length). */
export const SEAL_STAMP = 0.6;

export function promiseTimeline(promises: number, claims: number, timing: PromiseTiming = PROMISE_TIMING): PromiseTimeline {
  const rows = Array.from({ length: Math.max(0, promises) }, (_, index) => round(timing.start + index * timing.row));
  const lastWritten = rows.length ? timing.start + (rows.length - 1) * timing.row + timing.write : timing.start;
  const sign = round(lastWritten + (rows.length ? timing.signGap : 0));
  const seal = round(Math.max(sign, sign + timing.sign - timing.stampOverlap));
  const claimStarts = Array.from({ length: Math.max(0, claims) }, (_, index) => round(index * timing.claimRow));
  const claimEnd = claimStarts.length ? round((claimStarts.length - 1) * timing.claimRow + timing.claim) : 0;
  return { promises: rows, sign, seal, promiseEnd: round(seal + SEAL_STAMP), claims: claimStarts, claimEnd };
}
