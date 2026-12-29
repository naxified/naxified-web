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

// The other way round: how far through the stage project `index` is the one in front.
export function stageProgressFor(index: number, count: number): number {
  return clamp((clamp(index / Math.max(1, count - 1)) + 0.06) / 1.12);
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

// Piles: how stacked the cards are, 1 (one pile) until the track's top has risen to 80% of the viewport and 0
// (the row) once it reaches 45% (was 75% to 20%: the client found it too slow, 14 Dec). Smoothstep, so the pile lifts off gently and the
// cards settle softly into the row. `top` is the track's top relative to the viewport.
export function stackAmount(top: number, viewportHeight: number): number {
  const spread = clamp((viewportHeight * 0.8 - top) / (viewportHeight * 0.35));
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

// About project reel: how far the screens have come in from the right (0 to 1, over the first eighth of the
// pinned stretch), and which project is in front, from 0 to count - 1, over the rest, the last tenth holding the
// last one.
export function reelProgress(progress: number, count: number): { enter: number; position: number } {
  const p = clamp(progress);
  const enter = clamp(p / 0.12);
  const eased = 1 - (1 - enter) ** 3;
  return { enter: eased, position: clamp((p - 0.12) / 0.78) * Math.max(0, count - 1) };
}

// The other way round: how far through the reel project `index` is the one in front.
export function reelProgressFor(index: number, count: number): number {
  return clamp(0.12 + 0.78 * clamp(index / Math.max(1, count - 1)));
}

// Brand Identity design desk, playing on its own: where the story is (0 to `steps`) after `elapsed` ms of play. Each
// step takes `stepMs`; the empty pad rests for `holdStart` first and the finished logo for `holdEnd` after, then it
// starts again. `cycle` counts the runs, so the desk can tell when it has started over.
export function deskClock(elapsed: number, steps: number, stepMs: number, holdStart: number, holdEnd: number): { position: number; cycle: number } {
  const run = holdStart + steps * stepMs + holdEnd;
  const t = Math.max(0, elapsed);
  const cycle = Math.floor(t / run);
  const within = t - cycle * run;
  return { position: clamp((within - holdStart) / Math.max(1, steps * stepMs)) * steps, cycle };
}

// Brand Identity design desk: the step on show (0 to steps - 1) at a position, the last one staying on at the end.
export function deskStep(position: number, steps: number): number {
  return Math.max(0, Math.min(steps - 1, Math.floor(position)));
}

// A story that repeats one motion every step (the SEO & AEO monthly loop): how far through the step under way it is,
// 0 to 1, the last step staying at 1 once it is done.
export function stepPhase(position: number, steps: number): number {
  return clamp(position - deskStep(position, steps));
}

// Brand Identity design desk: how far one drawing on the pad has come (0 to 1). It runs from `from` to `to` of its
// own step (each 0 to 1), so a step can draw several things one after another.
export function deskStroke(position: number, step: number, from: number, to: number): number {
  return clamp((position - step - from) / Math.max(0.0001, to - from));
}

// Cards that gather into place as they scroll in (ScrollAssemble): how far one has arrived, 0 while its top is below
// 95% of the viewport and 1 once it has risen to 45% of it, easing in and out. `lag` (0 to 1) holds it back by that
// share of the way, so cards further right arrive a little after the ones on their left.
export function arrival(top: number, viewportHeight: number, lag: number, span = 0.5): number {
  const t = clamp((viewportHeight * 0.95 - top) / Math.max(1, viewportHeight * span) - lag);
  return t * t * (3 - 2 * t);
}

// Cards that gather into place: the hold-back for a card whose left edge is at `left`, a quarter of the way at most
// for the card furthest right of the grid.
export function columnLag(left: number, gridLeft: number, gridWidth: number): number {
  return clamp((left - gridLeft) / Math.max(1, gridWidth)) * 0.25;
}

// Brand guidelines book: the page open at a point of the pinned scroll, each of `pages` taking an equal share and the
// last staying open at the end.
export function bookPage(progress: number, pages: number): number {
  return Math.max(0, Math.min(pages - 1, Math.floor(clamp(progress) * pages)));
}

// Brand guidelines book: where in the pinned scroll a page sits, the middle of its share, for a click on its tab.
export function bookProgressFor(page: number, pages: number): number {
  return clamp((page + 0.5) / Math.max(1, pages));
}

// Cards that gather into place: one frame's step of a value easing toward its target, a share `rate` of the way,
// landing exactly on the target once it is within a thousandth.
export function easeToward(now: number, target: number, rate: number): number {
  const next = now + (target - now) * clamp(rate);
  return Math.abs(target - next) < 0.001 ? target : next;
}

// Stacked step cards: how far the next card has slid over this one, 0 while it is still below this card and 1 once
// it has covered it. `top` and `height` are this card's, `nextTop` the next card's, all relative to the viewport.
export function coverAmount(top: number, height: number, nextTop: number): number {
  return clamp((top + height - nextTop) / Math.max(1, height));
}

// Website Design Figma board: where the designer's cursor is at a point of the story (0 to the number of steps),
// gliding between waypoints (each { at, x, y }, `at` in the same units, in order) with an ease in and out, resting on
// the first before it and on the last after it.
export function cursorAt(position: number, waypoints: { at: number; x: number; y: number }[]): { x: number; y: number } {
  const first = waypoints[0];
  if (!first) return { x: 0, y: 0 };
  if (position <= first.at) return { x: first.x, y: first.y };
  for (let i = 1; i < waypoints.length; i++) {
    const to = waypoints[i]!;
    const from = waypoints[i - 1]!;
    if (position <= to.at) {
      const t = clamp((position - from.at) / Math.max(0.0001, to.at - from.at));
      const e = t * t * (3 - 2 * t);
      return { x: from.x + (to.x - from.x) * e, y: from.y + (to.y - from.y) * e };
    }
  }
  const last = waypoints[waypoints.length - 1]!;
  return { x: last.x, y: last.y };
}

// Tabs turned by the scroll: how far through the open tab's own share the page has scrolled (0 to 1), so the open
// tab can show its progress; the last tab stays full once it is reached.
export function tabProgress(progress: number, count: number): number {
  if (count <= 0) return 0;
  const index = bookPage(progress, count);
  return index === count - 1 && progress >= 1 ? 1 : clamp(clamp(progress) * count - index);
}

// E-commerce store build: when the k-th of `count` test-order checks is ticked, as a share of the pinned scroll. The
// checks run through the Build stage (from `from` to `to` of the whole scroll), one after another.
export function checkAt(index: number, count: number, from: number, to: number): number {
  return from + ((to - from) * (index + 1)) / Math.max(1, count + 1);
}

// A horizontal track of `count` panels driven by the scroll: which panel is in front, as a position from 0 to
// count - 1. Each panel rests for `rest` of its share before the track slides on, eased, to the next; the last rests
// at the end.
export function trackPosition(progress: number, count: number, rest = 0.55): number {
  if (count <= 1) return 0;
  const span = clamp(progress) * (count - 1);
  const index = Math.min(count - 2, Math.floor(span));
  const within = span - index;
  const t = clamp((within - rest / 2) / Math.max(0.0001, 1 - rest));
  return index + t * t * (3 - 2 * t);
}

// SEO & AEO layer stack: what the pinned scroll has built at a point of it (0 to 1). The first `lead` of the scroll
// shows the empty plot; the rest is shared equally by the `count` layers, each laid at the start of its share and
// open until the next one lands. `within` is how far through the open layer's share the page is (0 to 1), and the
// stack counts as built (its results light up) once `settle` of the last layer's share has passed.
export function layerStack(progress: number, count: number, lead = 0.06, settle = 0.35): { laid: number; open: number; within: number; built: boolean } {
  const p = clamp(progress);
  if (count <= 0 || p < lead) return { laid: 0, open: 0, within: 0, built: false };
  const at = Math.min(count, ((p - lead) / Math.max(0.0001, 1 - lead)) * count);
  const open = Math.min(count - 1, Math.floor(at));
  return { laid: open + 1, open, within: clamp(at - open), built: at >= count - 1 + settle };
}

// SEO & AEO layer stack: where in the pinned scroll a layer's tab takes the page, the middle of its share, so the
// layer has landed (and, for the last one, the stack is built).
export function layerProgressFor(index: number, count: number, lead = 0.06): number {
  return clamp(lead + ((1 - lead) * (index + 0.5)) / Math.max(1, count));
}

// Legal pages' contents: which section is being read. `tops` are the sections' tops relative to the viewport, in
// order; the current one is the last whose top has risen past the reading line. Before the first, the first; once
// the page has reached its end (`atEnd`), the last, which may be too short to ever reach the line.
export function activeSection(tops: readonly number[], line: number, atEnd: boolean): number {
  if (tops.length === 0) return -1;
  if (atEnd) return tops.length - 1;
  let current = 0;
  tops.forEach((top, i) => {
    if (top <= line) current = i;
  });
  return current;
}

// Legal pages' contents: how much of the document has been read, 0 while its top is still below the reading line
// and 1 once its bottom is in view.
export function documentProgress(top: number, height: number, line: number, viewportHeight: number): number {
  return clamp((line - top) / Math.max(1, height - (viewportHeight - line)));
}

// Legal pages' contents: where a section counts as being read, a third of the way down the viewport and never
// above 260px, so a section a contents link has just brought in under the header (224px from the top with the
// smooth scroll, 112px without) is always the current one.
export function readingLine(viewportHeight: number): number {
  return Math.max(260, viewportHeight * 0.3);
}

// A running row's speed while the page scrolls by `dy` px in a frame (ScrollMarquee): down runs it its own way, up
// turns it round, each faster the quicker the scroll (up to 7x), and a frame with no movement keeps the last way.
export function marqueeRate(dy: number, lastDirection: 1 | -1 | number): { direction: 1 | -1; rate: number } {
  const direction: 1 | -1 = dy > 0 ? 1 : dy < 0 ? -1 : lastDirection < 0 ? -1 : 1;
  return { direction, rate: direction * (1 + Math.min(Math.abs(dy) * 0.12, 6)) };
}

// How far a row drifts sideways as its block crosses the screen (VideoReviewCarousel): `range` px to the right as the
// block comes up from the bottom, none when its middle is at the middle of the screen, `range` px to the left as it
// leaves at the top. So a scroll down carries it left and a scroll up right.
export function scrollDrift(top: number, height: number, viewportHeight: number, range: number): number {
  const travel = viewportHeight + height;
  if (travel <= 0) return 0;
  const progress = Math.min(1, Math.max(0, (viewportHeight - top) / travel));
  return (0.5 - progress) * 2 * range;
}

// The footer's landscape: how much of its rise is left, 1 as its top enters the screen and 0 from the moment its
// bottom meets the bottom of the screen (the end of the page). Eased, so the wordmark settles instead of stopping.
export function riseOffset(top: number, height: number, viewportHeight: number): number {
  const left = 1 - clamp((viewportHeight - top) / Math.max(1, height));
  return left * left;
}
