// The Partnership page's scene timing, kept pure so it can be tested. Each section's markup writes these moments
// (in seconds after the section is seen) as inline custom properties, and its CSS plays each part at its moment.

// two decimals: the times go into inline styles
const round = (seconds: number) => Math.round(seconds * 100) / 100;
const clamp = (value: number, min = 0, max = 1) => Math.min(max, Math.max(min, value));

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

// A Real Team Behind Your Clients: the faces first appear as a constellation, spread out and joined by lines, then
// gather into their overlapping row. Positions are in "steps", the distance from one face to the next in the row:
// face i rests at (i, 0); `spread` widens the row from its first face (so it never leaves its column), and each face
// sits a little above or below it in a fixed, irregular pattern (down by at most `drop`, up by at most `lift`), so
// it reads as a constellation, not a wave. `x`/`y` is where face i starts and `dx`/`dy` how far that is from its
// place in the row. Each face is joined to the next and every other face to the one after that.
const CONSTELLATION_Y = [0.15, 1.45, 0.55, 1.95, 0.05, 1.25, 2.1, 0.45, 1.6];

export type Star = { x: number; y: number; dx: number; dy: number };

export function constellation(count: number, spread = 1.2, lift = 0.3, drop = 2.1): { stars: Star[]; links: [number, number][] } {
  const stars = Array.from({ length: Math.max(0, count) }, (_, i) => {
    const pattern = CONSTELLATION_Y[i % CONSTELLATION_Y.length]!;
    const x = round(i * spread);
    const y = round(Math.min(drop, Math.max(-lift, pattern - lift)));
    return { x, y, dx: round(x - i), dy: y };
  });
  const links: [number, number][] = [];
  for (let i = 0; i + 1 < count; i += 1) links.push([i, i + 1]);
  for (let i = 0; i + 2 < count; i += 2) links.push([i, i + 2]);
  return { stars, links };
}
