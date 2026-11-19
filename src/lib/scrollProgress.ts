// The arithmetic behind the pinned sections, kept free of the DOM so it can be tested.

const clamp = (value: number, min = 0, max = 1) => Math.min(max, Math.max(min, value));

// How far the page has scrolled through a pinned block: 0 when its top meets the top of the viewport,
// 1 when its bottom meets the bottom. `top` is the block's top relative to the viewport.
export function pinProgress(top: number, blockHeight: number, viewportHeight: number): number {
  return clamp(-top / Math.max(1, blockHeight - viewportHeight));
}

// About statement: which word is lit. The last tenth of the travel holds the final word.
export function litWord(progress: number, words: number): number {
  if (words <= 0) return 0;
  return Math.min(words - 1, Math.floor(Math.min(0.9999, clamp(progress) / 0.9) * words));
}

// Selected Work stage: the project position, 0 at the first project and count-1 at the last, with a short
// hold at both ends so the first and last projects sit still for a moment.
export function stagePosition(progress: number, count: number): number {
  return clamp(progress * 1.12 - 0.06) * Math.max(0, count - 1);
}

// A screen is fully lit at its own turn and fades out two thirds of a turn either side.
export function screenOpacity(position: number, index: number): number {
  return Math.max(0, 1 - Math.abs(position - index) * 1.5);
}

// Text on the stage is bright in the middle band and fades above and below it. `y` is the text's centre as a
// fraction of the stage height (0 top, 1 bottom). Never fully hidden: 0.12 at the faintest.
export function bandOpacity(y: number): number {
  let o = 1;
  if (y < 0.2) o = 0.12 + Math.max(0, (y - 0.04) / 0.16) * 0.88;
  else if (y > 0.6) o = 1 - Math.min(1, (y - 0.6) / 0.16) * 0.84;
  return clamp(o, 0.12, 1);
}
