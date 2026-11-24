// The AI Automation page's motion maths, kept pure so it can be tested: the workflows that run one after another,
// the line drawn down "How it works" with the scroll, and where the tools sit on their orbits.

const clamp = (value: number, min = 0, max = 1) => Math.min(max, Math.max(min, value));

// Workflows: the next card to run after `current` (-1 for none yet), wrapping, skipping the cards off screen.
// -1 when none is on screen.
export function nextOnScreen(current: number, onScreen: readonly boolean[]): number {
  const count = onScreen.length;
  for (let step = 1; step <= count; step += 1) {
    const index = (((current + step) % count) + count) % count;
    if (onScreen[index]) return index;
  }
  return -1;
}

// Workflows: where a card of the bento flies in from as the page scrolls it into view (asked by the client). The
// cards towards the bento's edges swing in from their own side, turned that way, the middle ones rise almost
// straight up, so each row fans in like a hand of cards. `center` is the card's centre, `gridLeft` and `gridWidth`
// the bento's; `reach` the furthest a card comes from sideways (px).
export function fanFrom(center: number, gridLeft: number, gridWidth: number, reach = 160): { dx: number; dy: number; rot: number } {
  const side = clamp(((center - gridLeft) / Math.max(1, gridWidth)) * 2 - 1, -1, 1);
  return { dx: side * reach, dy: 90 + Math.abs(side) * 40, rot: side * 7 };
}

// How it works: how far the line has been drawn down the timeline (0 to 1). Its tip follows a reading line `at` of
// the way down the screen: 0 while the timeline's top is below it, 1 once its bottom has risen above it.
export function traceFill(top: number, height: number, viewportHeight: number, at = 0.6): number {
  return clamp((viewportHeight * at - top) / Math.max(1, height));
}

// How it works: which of the stops (each at its own fraction of the timeline) the line has reached.
export function traceReached(fill: number, stops: readonly number[]): boolean[] {
  return stops.map((stop) => fill + 1e-9 >= stop);
}

// Tools: where a tool sits on its orbit, as a percentage of the stage from its centre (the stage is square):
// `index` of `count` tools spread evenly round the circle, starting at `start` degrees (0 is the top, clockwise).
export function orbitPoint(index: number, count: number, radius: number, start = 0): { x: number; y: number; angle: number } {
  const angle = (start + (360 / Math.max(1, count)) * index) % 360;
  const rad = (angle * Math.PI) / 180;
  return { x: 50 + radius * Math.sin(rad), y: 50 - radius * Math.cos(rad), angle };
}

// Tools: how far the four group cards have come in with the scroll (0 to 1), read from where the hub is on screen,
// as every card is connected to it: 0 while the hub is below 95% of the viewport, 1 once it has risen to 55% of it,
// a little under the middle, so the four are in while the whole block is on screen.
export function hubProgress(hubY: number, viewportHeight: number): number {
  return clamp((viewportHeight * 0.95 - hubY) / Math.max(1, viewportHeight * 0.4));
}

// Tools: one group card's share of that progress, the `order`th of `count` to come in, each taking `span` of the way,
// the next starting before the one before it has finished.
export function groupShare(progress: number, order: number, count: number, span = 0.4): number {
  const start = count > 1 ? (order / (count - 1)) * (1 - span) : 0;
  return clamp((progress - start) / Math.max(0.0001, span));
}

// Tools: what a group card shows at its share `g` (0 to 1). A beam is drawn out from the hub to the card's side
// (beam), then the card is pulled out from that side (card, eased in and out), each of its `tools` ticks in one
// after another (ticks) and its note comes last (note), while the beam fades once the card is in (glow). At 1
// everything stands and the beam is gone.
export function groupEntrance(g: number, tools: number): { beam: number; glow: number; card: number; ticks: number[]; note: number } {
  const card = clamp((g - 0.22) / 0.45);
  return {
    beam: clamp(g / 0.32),
    glow: g <= 0 ? 0 : 1 - clamp(5 * g - 4),
    card: card * card * (3 - 2 * card),
    ticks: Array.from({ length: tools }, (_, index) => clamp((g - 0.48 - (index / Math.max(1, tools)) * 0.3) / 0.16)),
    note: clamp(5 * g - 4),
  };
}

// Tools: the beam's path from the hub to a card, a curve that leaves the hub and meets the card level.
export function beamPath(from: { x: number; y: number }, to: { x: number; y: number }): string {
  const bend = (to.x - from.x) / 2;
  const f = (value: number) => value.toFixed(1);
  return `M${f(from.x)} ${f(from.y)} C${f(from.x + bend)} ${f(from.y)} ${f(to.x - bend)} ${f(to.y)} ${f(to.x)} ${f(to.y)}`;
}

// Tools: how fast the orbits turn (their playback rate) `elapsed` ms after the last group card came in: from a
// standstill up to `peak` times their speed over the first fifth of `duration`, then easing back to their own speed.
export function spinRate(elapsed: number, peak = 9, duration = 3000): number {
  const t = clamp(elapsed / Math.max(1, duration));
  const up = clamp(t / 0.2);
  const down = (1 - clamp((t - 0.2) / 0.8)) ** 2;
  return up * up * (3 - 2 * up) * (1 + (peak - 1) * down);
}
