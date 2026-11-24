// The AI Automation journey ("One Journey, Automated From End To End."): the loop the example lead travels and where
// the scroll has taken her, kept free of the DOM so it can be tested. Positions are in the stage's own units (a
// 1200 × 600 box that scales as one), so the track, the stations and the lead line up at any width.

export type Point = { x: number; y: number };

const clamp = (value: number, min = 0, max = 1) => Math.min(max, Math.max(min, value));
const lerp = (from: number, to: number, t: number) => from + (to - from) * t;
// eases in and out, so the lead sets off and arrives gently
const ease = (t: number) => {
  const u = clamp(t);
  return u * u * (3 - 2 * u);
};

export const JOURNEY_STAGE = { w: 1200, h: 600 };

// The loop: a rounded rectangle. The leads come in on its left side, half way down; the lead goes up, along the top
// through the six stations, down the right side and back along the bottom to where she came in.
export const JOURNEY_LOOP = { left: 330, right: 1176, top: 72, bottom: 548, r: 44 };
// the first and the last station along the top
export const JOURNEY_STATIONS = { first: 436, last: 1096 };

type Segment = { length: number; at: (t: number) => Point };

const line = (from: Point, to: Point): Segment => ({
  length: Math.hypot(to.x - from.x, to.y - from.y),
  at: (t) => ({ x: lerp(from.x, to.x, t), y: lerp(from.y, to.y, t) }),
});
// a quarter turn, clockwise on screen, from angle `start` (radians, y pointing down)
const quarter = (center: Point, r: number, start: number): Segment => ({
  length: (Math.PI * r) / 2,
  at: (t) => {
    const angle = start + (t * Math.PI) / 2;
    return { x: center.x + r * Math.cos(angle), y: center.y + r * Math.sin(angle) };
  },
});

const { left: L, right: R, top: T, bottom: B, r } = JOURNEY_LOOP;
const MID = (T + B) / 2;

// where the leads come in, and where the lead comes back to
export const JOURNEY_ENTRY: Point = { x: L, y: MID };

const SEGMENTS: Segment[] = [
  line({ x: L, y: MID }, { x: L, y: T + r }),
  quarter({ x: L + r, y: T + r }, r, Math.PI),
  line({ x: L + r, y: T }, { x: R - r, y: T }),
  quarter({ x: R - r, y: T + r }, r, (3 * Math.PI) / 2),
  line({ x: R, y: T + r }, { x: R, y: B - r }),
  quarter({ x: R - r, y: B - r }, r, 0),
  line({ x: R - r, y: B }, { x: L + r, y: B }),
  quarter({ x: L + r, y: B - r }, r, Math.PI / 2),
  line({ x: L, y: B - r }, { x: L, y: MID }),
];

export const LOOP_LENGTH = SEGMENTS.reduce((sum, segment) => sum + segment.length, 0);

// The loop as an SVG path, from where the leads come in, the same way round as loopPoint.
export function loopPath(): string {
  const arc = (x: number, y: number) => `A${r} ${r} 0 0 1 ${x} ${y}`;
  return [`M${L} ${MID}`, `V${T + r}`, arc(L + r, T), `H${R - r}`, arc(R, T + r), `V${B - r}`, arc(R - r, B), `H${L + r}`, arc(L, B - r), `V${MID}`].join(" ");
}

// The point `fraction` of the way round the loop (0 and 1 are where the leads come in).
export function loopPoint(fraction: number): Point {
  let rest = clamp(fraction) * LOOP_LENGTH;
  for (const segment of SEGMENTS) {
    if (rest <= segment.length) return segment.at(segment.length ? rest / segment.length : 0);
    rest -= segment.length;
  }
  return { ...JOURNEY_ENTRY };
}

// Where station `index` of `count` sits along the top.
export function stationX(index: number, count: number): number {
  const { first, last } = JOURNEY_STATIONS;
  return count <= 1 ? first : lerp(first, last, index / (count - 1));
}

// How far round the loop station `index` of `count` is.
export function stationFraction(index: number, count: number): number {
  const upAndRound = SEGMENTS[0]!.length + SEGMENTS[1]!.length;
  return (upAndRound + stationX(index, count) - (L + r)) / LOOP_LENGTH;
}

// The lead sources stand in a column left of the loop, `SOURCE_GAP` apart and centred on where the leads come in; a
// beam runs from each (from `SOURCE_EDGE`) and bends into the entry.
export const SOURCE_GAP = 64;
export const SOURCE_EDGE = 232;

export function sourceY(index: number, count: number): number {
  return MID + (index - (count - 1) / 2) * SOURCE_GAP;
}

export function beamPath(index: number, count: number): string {
  const y = sourceY(index, count);
  const bend = (L - SOURCE_EDGE) / 2;
  return `M${SOURCE_EDGE} ${y} C${SOURCE_EDGE + bend} ${y} ${L - bend} ${MID} ${L} ${MID}`;
}

export const JOURNEY_TIMING = {
  // the scroll before the lead sets off, and the share at the end she takes to come back round (the last `hold` of
  // it she rests, home)
  lead: 0.04,
  back: 0.16,
  hold: 0.04,
  // through a stage's share: she arrives by `arrive`, the trigger fires at `fire`, the workflows run one after
  // another from `run` over `runFor`, and the stage is done at `done`
  arrive: 0.24,
  fire: 0.2,
  run: 0.34,
  runFor: 0.4,
  done: 0.82,
};

export type JourneyState = {
  // the stage she is at (0 until she sets off), and how far through its share the scroll is
  stage: number;
  within: number;
  started: boolean;
  // how far round the loop she is
  travel: number;
  // how far back round to the start she has come, and whether she is home
  back: number;
  home: boolean;
};

// Where the scroll (0 to 1 through the pinned stretch) has taken the lead through `count` stages.
export function journeyAt(progress: number, count: number): JourneyState {
  const { lead, back, hold, arrive } = JOURNEY_TIMING;
  const p = clamp(progress);
  const end = 1 - back;
  const share = (end - lead) / Math.max(1, count);
  const at = (p - lead) / share;
  const stage = clamp(Math.floor(at), 0, Math.max(0, count - 1));
  const within = p < lead ? 0 : clamp(at - stage);
  const returning = clamp((p - end) / (back - hold));
  let travel = 0;
  if (count > 0 && returning > 0) travel = lerp(stationFraction(count - 1, count), 1, ease(returning));
  else if (count > 0 && p >= lead) travel = lerp(stage === 0 ? 0 : stationFraction(stage - 1, count), stationFraction(stage, count), ease(within / arrive));
  return { stage, within, started: p >= lead, travel, back: returning, home: returning >= 1 };
}

// Where in the pinned stretch a station's button takes the page: late in that stage's share, once it has run.
export function journeyProgressFor(index: number, count: number): number {
  const { lead, back } = JOURNEY_TIMING;
  return clamp(lead + ((1 - back - lead) / Math.max(1, count)) * (clamp(index, 0, count - 1) + 0.88));
}

export type StageMarks = { on: boolean; fired: boolean; lit: number; done: boolean };

// How far stage `index` has run: whether it is the open one, whether what starts it has fired, how many of its
// `workflows` have run and whether it is done.
export function stageMarks(state: JourneyState, index: number, workflows: number): StageMarks {
  const { fire, run, runFor, done } = JOURNEY_TIMING;
  if (!state.started || index > state.stage) return { on: index === state.stage, fired: false, lit: 0, done: false };
  if (index < state.stage || state.back > 0) return { on: index === state.stage, fired: true, lit: workflows, done: true };
  const step = runFor / Math.max(1, workflows);
  let lit = 0;
  for (let k = 0; k < workflows; k++) if (state.within >= run + k * step) lit = k + 1;
  return { on: true, fired: state.within >= fire, lit, done: state.within >= done };
}

// How many moments the lead's own feed shows: one for each stage done, and one more once she is back.
export function seenCount(state: JourneyState, count: number): number {
  if (!state.started) return 0;
  const done = state.stage + (stageMarks(state, state.stage, 0).done ? 1 : 0);
  return Math.min(count, done) + (state.back >= 0.85 ? 1 : 0);
}

// Where moment `index` sits in the feed when `shown` are in it: the newest on top (0), the older ones below it; past
// `rows` it has left the feed.
export function feedSlot(index: number, shown: number, rows = 4): { slot: number; in: boolean } {
  const slot = shown - 1 - index;
  return { slot, in: index < shown && slot < rows };
}

// Where the lead's label goes beside her, clear of the stations and the open stage: to her left on the left side (over
// the beams), under her along the bottom, and over her everywhere else.
export function labelSide(point: Point): "left" | "up" | "down" {
  if (point.x <= L + 0.5) return "left";
  return point.y > B - r ? "down" : "up";
}
