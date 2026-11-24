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

// How it works: how far the line has been drawn down the timeline (0 to 1). Its tip follows a reading line `at` of
// the way down the screen: 0 while the timeline's top is below it, 1 once its bottom has risen above it.
export function traceFill(top: number, height: number, viewportHeight: number, at = 0.6): number {
  return clamp((viewportHeight * at - top) / Math.max(1, height));
}

// How it works: how many of the stops (each at its own fraction of the timeline, in order) the line has reached.
export function traceReached(fill: number, stops: readonly number[]): number {
  let reached = 0;
  for (const stop of stops) if (fill + 1e-9 >= stop) reached += 1;
  return reached;
}

// Tools: where a tool sits on its orbit, as a percentage of the stage from its centre (the stage is square):
// `index` of `count` tools spread evenly round the circle, starting at `start` degrees (0 is the top, clockwise).
export function orbitPoint(index: number, count: number, radius: number, start = 0): { x: number; y: number; angle: number } {
  const angle = (start + (360 / Math.max(1, count)) * index) % 360;
  const rad = (angle * Math.PI) / 180;
  return { x: 50 + radius * Math.sin(rad), y: 50 - radius * Math.cos(rad), angle };
}
