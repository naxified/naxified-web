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

// Video reviews: how stacked the cards are, 1 (one pile) until the track's top has risen to three quarters of
// the viewport and 0 (the row) once it reaches a fifth. Smoothstep, so the pile lifts off gently and the
// cards settle softly into the row. `top` is the track's top relative to the viewport.
export function stackAmount(top: number, viewportHeight: number): number {
  const spread = clamp((viewportHeight * 0.75 - top) / (viewportHeight * 0.55));
  return 1 - spread * spread * (3 - 2 * spread);
}

// Where the k-th card behind the current one sits in the pile: a little higher, smaller and darker each, so
// the edges of the cards behind read as depth above the top card; from the fifth on they fade out of the pile.
export function pileOffset(k: number): { dy: number; scale: number; dim: number; hidden: boolean } {
  const depth = Math.min(Math.max(0, k), 4);
  return { dy: -18 * depth, scale: 1 - 0.05 * depth, dim: 0.14 * depth, hidden: k > 3 };
}

// The pile only opens: once the cards have spread they stay in the row while the visitor scrolls back up,
// and pile up again only after the track has gone below the bottom of the viewport. `opened` is whether
// they have spread since then; returns the stack amount to use and the new `opened`.
export function oneWayStack(amount: number, opened: boolean, top: number, viewportHeight: number): { amount: number; opened: boolean } {
  if (top > viewportHeight) return { amount, opened: false };
  if (opened || amount <= 0.001) return { amount: 0, opened: true };
  return { amount, opened: false };
}

// About statement: the lit words, a few at a time, moving one word per step.
export function litWindow(index: number, words: number, size = 3): { from: number; to: number } {
  const from = Math.max(0, Math.min(index, words - size));
  return { from, to: Math.min(words, from + size) - 1 };
}

// Services: while the tabs are pinned, which service the page scroll has reached. `pinned` is how far the
// pinned block has been scrolled (px) over `travel` px of pin; each service gets an equal share.
export function tabAtScroll(pinned: number, travel: number, count: number): number {
  if (count <= 0 || travel <= 0) return 0;
  const progress = Math.min(0.9999, Math.max(0, pinned / travel));
  return Math.floor(progress * count);
}

// Services story: how far a group has collapsed into its dock card, 0 (open) to 1 (a card). It starts when the
// group's bottom rises past `start` (px from the top of the viewport) and ends when it reaches `end`.
export function collapseProgress(bottom: number, start: number, end: number): number {
  if (start <= end) return bottom <= end ? 1 : 0;
  return clamp((start - bottom) / (start - end));
}

// Services story: the dock cards' journey down into the diagram, 0 (in the dock) to 1 (in place), smoothstep
// eased. It starts when the diagram's top rises past `start` and ends at `end` (px from the viewport top).
export function landingProgress(diagramTop: number, start: number, end: number): number {
  const t = collapseProgress(diagramTop, start, end);
  return t * t * (3 - 2 * t);
}

// Where a card sits on its way from `from` to `to`, `t` of the way (0..1).
export function lerp(from: number, to: number, t: number): number {
  return from + (to - from) * t;
}

// A block that sticks `stickyTop` px from the top of the viewport for `travel` px of scroll: 0 until it sticks,
// 1 once the visitor has scrolled `travel` px past that point. `top` is the block's top relative to the viewport.
export function stickyProgress(top: number, stickyTop: number, travel: number): number {
  return clamp((stickyTop - top) / Math.max(1, travel));
}

// Case study showcase: the scale of the screen as it grows into the column, from `from` to full size, easing
// out so it slows as it arrives.
export function growScale(progress: number, from: number): number {
  const eased = 1 - (1 - clamp(progress)) ** 3;
  return from + (1 - from) * eased;
}

// About mission story: how far the page has come through it, starting `lead` of a viewport before the block
// pins (so the pieces are already on their way as it scrolls in) and ending when its bottom meets the bottom
// of the viewport. `top` is the block's top relative to the viewport.
export function storyProgress(top: number, blockHeight: number, viewportHeight: number, lead: number): number {
  const start = viewportHeight * lead;
  return clamp((start - top) / Math.max(1, blockHeight - viewportHeight + start));
}

// About mission story: how far the photo's pieces have come together into the mark (0 scattered, 1 whole,
// over the first 35% of the story, easing in and out), and whether the vision has taken the mission's place
// (from 60% on).
export function missionStory(progress: number): { assembled: number; vision: boolean } {
  const t = clamp(progress / 0.35);
  return { assembled: t * t * (3 - 2 * t), vision: progress >= 0.6 };
}

// About statement: how far it has been read, 0 when its top is 85% down the viewport and 1 when its bottom has
// risen to 40% of it, so the words light up while the statement crosses the middle of the screen.
export function readProgress(top: number, height: number, viewportHeight: number): number {
  const start = viewportHeight * 0.85;
  const end = viewportHeight * 0.4 - height;
  return clamp((start - top) / Math.max(1, start - end));
}

// About team deck: how far the team has been dealt from the deck into its columns, 0 while the grid's top is still
// below the middle of the viewport and 1 once its bottom has come up to 95% of it.
export function dealProgress(gridTop: number, gridHeight: number, viewportHeight: number): number {
  const start = viewportHeight * 0.55;
  const end = viewportHeight * 0.95 - gridHeight;
  return clamp((start - gridTop) / Math.max(1, start - end));
}

// About team deck: how far card `index` has travelled from the deck to its place (0 to 1, easing out),
// the cards leaving the deck one after another as `progress` runs from 0 to 1.
export function dealt(progress: number, index: number, count: number): number {
  const t = clamp(progress * count - index);
  return 1 - (1 - t) ** 3;
}

// About team deck: where a card waiting in the deck sits, relative to the deck's place, `depth` cards from the
// top (0 for the top card, which is the next to be dealt). The deck is squared up like a pack of cards: each
// card a little higher and smaller than the one in front, so their top edges show, and from the fifth down they
// hide behind.
export function deckPose(depth: number): { y: number; scale: number; opacity: number } {
  const d = Math.max(0, depth);
  return { y: d === 0 ? 0 : -12 * Math.min(d, 4), scale: 1 - 0.04 * Math.min(d, 4), opacity: d > 5 ? 0 : 1 };
}

// About promises: how far the light has run along the line, 0 while the line is 85% down the viewport and 1 once
// it has risen to 45% of it (for an upright line, once its bottom has).
export function lineScroll(top: number, height: number, viewportHeight: number): number {
  return clamp((viewportHeight * 0.85 - top) / Math.max(1, viewportHeight * 0.4 + height));
}

// About promises: how far along the line the light has run (0 to 1) and how many of `count` promises it has
// reached, each one lit once the light gets to its own point on the line (the first at the start).
export function lineProgress(progress: number, count: number): { fill: number; lit: number } {
  const fill = clamp(progress);
  const step = count > 1 ? 1 / (count - 1) : 1;
  return { fill, lit: progress <= 0 ? 0 : Math.min(count, Math.floor(fill / step + 1e-9) + 1) };
}
