// The six glass objects of the Services menu (client request, 22 Dec: something 3D and very smooth for each service in
// place of its photo, in the style of three glass shapes the client sent), in the menu's order. Each is a few shapes
// (sdf.ts) and, for any moment, where every piece of it stands; a shape may be used by many pieces. No Three.js here:
// glassStage.ts draws them. Units: an object is about 2.4 across, y is up, z comes towards the visitor.
import { blend, capsule, lattice, ring, slab, type Sdf, type Vec } from "./sdf";

export type Shape = { sdf: Sdf; half: Vec; cell: number };
// A piece: which shape it is, and its place, turn (radians, applied x then y then z) and size.
export type Pose = { x: number; y: number; z: number; rx: number; ry: number; rz: number; s: number };
export type GlassObject = {
  shapes: Shape[];
  // the shape each piece uses
  pieces: number[];
  // writes every piece's pose for the time `t`, in seconds
  pose: (t: number, out: Pose[]) => void;
  // how the whole object rests, and how far it sways round from there
  rest: Vec;
  sway: number;
  // the whole object's size in the frame, so all six weigh the same to the eye
  size: number;
};

type Point = readonly [number, number];
const TAU = Math.PI * 2;

export const still = (): Pose => ({ x: 0, y: 0, z: 0, rx: 0, ry: 0, rz: 0, s: 1 });

function set(out: Pose[], index: number, pose: Partial<Pose>) {
  Object.assign(out[index]!, { x: 0, y: 0, z: 0, rx: 0, ry: 0, rz: 0, s: 1 }, pose);
}

// A slow wave, `every` seconds long, starting `at` of the way through it.
export const wave = (t: number, every: number, at = 0) => Math.sin((t / every + at) * TAU);

// Every `every` seconds something turns once, taking `takes` of them: which turn it is, and how far through, eased.
export function turn(t: number, every: number, takes: number): { count: number; progress: number } {
  const count = Math.floor(t / every);
  const x = Math.min(1, (t - count * every) / takes);
  return { count, progress: x * x * x * (x * (x * 6 - 15) + 10) };
}

function roundedRect(w: number, h: number, r: number, steps = 7): Point[] {
  const points: Point[] = [];
  const corners: [number, number, number][] = [
    [w / 2 - r, h / 2 - r, 0],
    [r - w / 2, h / 2 - r, 1],
    [r - w / 2, r - h / 2, 2],
    [w / 2 - r, r - h / 2, 3],
  ];
  for (const [cx, cy, quarter] of corners)
    for (let i = 0; i <= steps; i++) {
      const a = ((quarter + i / steps) * TAU) / 4;
      points.push([cx + Math.cos(a) * r, cy + Math.sin(a) * r]);
    }
  return points;
}

const plate = (w: number, h: number, r: number, depth: number, round: number, cell: number): Shape => ({
  sdf: slab(roundedRect(w, h, r), depth, round),
  half: [w / 2, h / 2, depth / 2],
  cell,
});

// ---------- Brand Identity: the Naxified mark, its four pieces drifting apart and closing again ----------
const MARK: Point[][] = [
  [[57.18, 71.87], [84.65, 24.3], [98.41, 48.14], [70.95, 95.71]],
  [[0, 77.36], [27.46, 29.79], [41.23, 53.63], [13.77, 101.2]],
  [[57.77, 24.91], [68.32, 43.18], [54.47, 67.18], [30.06, 24.91]],
  [[30.09, 82.32], [43.94, 58.32], [68.35, 100.59], [40.64, 100.59]],
]; // prettier-ignore
const MARK_SCALE = 2.46 / 98.41;
const markPieces = MARK.map((outline) => {
  const points = outline.map(([x, y]): Point => [(x - 49.2) * MARK_SCALE, (62.75 - y) * MARK_SCALE]);
  const x = points.reduce((sum, p) => sum + p[0], 0) / points.length;
  const y = points.reduce((sum, p) => sum + p[1], 0) / points.length;
  const local = points.map((p): Point => [p[0] - x, p[1] - y]);
  return { x, y, local, half: [Math.max(...local.map((p) => Math.abs(p[0]))), Math.max(...local.map((p) => Math.abs(p[1]))), 0.27] as Vec };
});
const brand: GlassObject = {
  shapes: markPieces.map(({ local, half }) => ({ sdf: slab(local, 0.54, 0.12), half, cell: 0.03 })),
  pieces: [0, 1, 2, 3],
  pose: (t, out) =>
    markPieces.forEach(({ x, y }, i) => {
      const open = 0.5 - 0.5 * Math.cos((t / 7) * TAU);
      set(out, i, { x: x * (1.02 + open * 0.13), y: y * (1.02 + open * 0.13), z: wave(t, 7, i * 0.25) * 0.16 * open, ry: wave(t, 7, i * 0.25) * 0.1 * open });
    }),
  rest: [-0.12, -0.42, 0],
  sway: 0.34,
  size: 1,
};

// ---------- Website UI/UX: the layers of a screen floating over each other, and a cursor ----------
const CURSOR: Point[] = [[-0.3, 0.42], [0.34, -0.06], [0.06, -0.11], [0.2, -0.4], [0.05, -0.46], [-0.08, -0.17], [-0.3, -0.34]]; // prettier-ignore
const uiUx: GlassObject = {
  shapes: [
    plate(2.05, 1.5, 0.17, 0.16, 0.06, 0.04),
    plate(1.1, 0.62, 0.13, 0.15, 0.06, 0.035),
    plate(0.62, 0.62, 0.13, 0.15, 0.06, 0.035),
    { sdf: slab(CURSOR, 0.24, 0.06), half: [0.36, 0.48, 0.12], cell: 0.024 },
  ],
  pieces: [0, 1, 2, 3],
  pose: (t, out) => {
    set(out, 0, { z: -0.42, y: wave(t, 6) * 0.03 });
    set(out, 1, { x: -0.36, y: 0.33 + wave(t, 6, 0.2) * 0.04, z: 0.08 + wave(t, 6, 0.1) * 0.07 });
    set(out, 2, { x: 0.62, y: -0.26 + wave(t, 6, 0.45) * 0.04, z: 0.14 + wave(t, 6, 0.4) * 0.07 });
    // the cursor goes from one card to the other
    set(out, 3, { x: -0.2 + wave(t, 8) * 0.42, y: -0.32 + wave(t, 8, 0.25) * 0.12, z: 0.62, rz: wave(t, 8, 0.1) * 0.08 });
  },
  rest: [0.36, -0.36, 0.06],
  sway: 0.16,
  size: 1.06,
};

// ---------- Website Development: a cube built of blocks, one layer of it turning at a time ----------
const STEP = 0.62;
const BLOCKS: Vec[] = [];
for (const x of [-1, 0, 1]) for (const y of [-1, 0, 1]) for (const z of [-1, 0, 1]) if (x || y || z) BLOCKS.push([x, y, z]);
// the layers in the order they turn: axis, which layer, which way
const TURNS: [axis: 0 | 1 | 2, layer: number, way: number][] = [[1, 1, 1], [0, -1, -1], [2, 1, 1], [1, -1, -1], [0, 1, 1], [1, 0, -1]]; // prettier-ignore
const development: GlassObject = {
  shapes: [plate(0.52, 0.52, 0.075, 0.52, 0.075, 0.024)],
  pieces: BLOCKS.map(() => 0),
  pose: (t, out) => {
    // a quarter turn leaves the cube looking as it did, so each turn starts from rest
    const { count, progress } = turn(t, 2.3, 1.7);
    const [axis, layer, way] = TURNS[count % TURNS.length]!;
    const angle = progress * way * (Math.PI / 2);
    const open = STEP * (1 + Math.sin(progress * Math.PI) * 0.07);
    const cos = Math.cos(angle);
    const sin = Math.sin(angle);
    BLOCKS.forEach((block, i) => {
      const at = [block[0] * open, block[1] * open, block[2] * open] as [number, number, number];
      if (block[axis] !== layer) return set(out, i, { x: at[0], y: at[1], z: at[2] });
      const b = ((axis + 1) % 3) as 0 | 1 | 2;
      const c = ((axis + 2) % 3) as 0 | 1 | 2;
      const [vb, vc] = [at[b], at[c]];
      at[b] = vb * cos - vc * sin;
      at[c] = vb * sin + vc * cos;
      set(out, i, { x: at[0], y: at[1], z: at[2], rx: axis === 0 ? angle : 0, ry: axis === 1 ? angle : 0, rz: axis === 2 ? angle : 0 });
    });
  },
  rest: [0.56, -0.785, 0],
  sway: 0.28,
  size: 0.93,
};

// ---------- E-commerce: a shopping bag, a coin circling it ----------
const BAG: Point[] = [[-0.72, 0.5], [0.72, 0.5], [0.86, -0.98], [-0.86, -0.98]]; // prettier-ignore
const bagBody = slab(BAG, 0.74, 0.12);
// a handle: two straight legs into the bag and half a ring over them
const handle = (z: number): Sdf => {
  const left = capsule([-0.36, 0.3, z], [-0.36, 0.72, z], 0.066);
  const right = capsule([0.36, 0.3, z], [0.36, 0.72, z], 0.066);
  const arch = ring(0.36, 0.066);
  return (x, y, at) => (y > 0.72 ? arch(x, y - 0.72, at - z) : Math.min(left(x, y, at), right(x, y, at)));
};
const front = handle(0.2);
const back = handle(-0.2);
const COIN: Point[] = Array.from({ length: 40 }, (_, i): Point => [Math.cos((i / 40) * TAU) * 0.27, Math.sin((i / 40) * TAU) * 0.27]);
const ecommerce: GlassObject = {
  shapes: [
    { sdf: (x, y, z) => blend(bagBody(x, y, z), Math.min(front(x, y, z), back(x, y, z)), 0.09), half: [0.9, 1.2, 0.4], cell: 0.04 },
    { sdf: slab(COIN, 0.13, 0.05), half: [0.28, 0.28, 0.07], cell: 0.026 },
  ],
  pieces: [0, 1, 1],
  pose: (t, out) => {
    set(out, 0, { y: -0.04 + wave(t, 6) * 0.03 });
    [0, 1].forEach((n) => {
      const a = (t / 9 + n / 2) * TAU;
      set(out, n + 1, { x: Math.cos(a) * 1.18, y: 0.1 + n * 0.12 + Math.sin(a) * 0.16, z: Math.sin(a) * 0.95, ry: t * 1.1 + n, s: 1 - n * 0.22 });
    });
  },
  rest: [0.16, -0.5, 0],
  sway: 0.36,
  size: 1.06,
};

// ---------- SEO & AEO: a magnifier, the spark of an AI answer in its lens ----------
const SPARK: Point[] = Array.from({ length: 64 }, (_, i): Point => {
  // a four-pointed star with hollow sides (a power of 2 would be a plain diamond)
  const a = (i / 64) * TAU;
  const c = Math.cos(a);
  const s = Math.sin(a);
  return [Math.sign(c) * Math.abs(c) ** 3.2 * 0.58, Math.sign(s) * Math.abs(s) ** 3.2 * 0.58];
});
const rim = ring(0.76, 0.125);
const DOWN = Math.SQRT1_2;
const grip = capsule([1.12 * DOWN, -1.12 * DOWN, 0], [1.72 * DOWN, -1.72 * DOWN, 0], 0.17);
const neck = capsule([0.8 * DOWN, -0.8 * DOWN, 0], [1.2 * DOWN, -1.2 * DOWN, 0], 0.085);
const seo: GlassObject = {
  shapes: [
    { sdf: (x, y, z) => blend(blend(rim(x, y, z), neck(x, y, z), 0.12), grip(x, y, z), 0.1), half: [1.42, 1.42, 0.2], cell: 0.036 },
    { sdf: slab(SPARK, 0.26, 0.04), half: [0.58, 0.58, 0.14], cell: 0.022 },
  ],
  pieces: [0, 1, 1],
  pose: (t, out) => {
    set(out, 0, { x: -0.24, y: 0.27, z: wave(t, 7) * 0.05 });
    set(out, 1, { x: -0.24, y: 0.27, z: 0.02, ry: wave(t, 6) * 0.7, s: 1 + wave(t, 3.5) * 0.06 });
    set(out, 2, { x: 0.82, y: 0.92 + wave(t, 5) * 0.05, z: 0.2, ry: wave(t, 5, 0.4) * 0.8, s: 0.5 + wave(t, 4, 0.3) * 0.05 });
  },
  rest: [-0.05, -0.38, 0],
  sway: 0.42,
  size: 1,
};

// ---------- AI Automation: a network whose core beats ----------
const net = lattice(1.2, 0.125, 0.2);
const automation: GlassObject = {
  shapes: [
    { sdf: net, half: [1.36, 1.36, 1.36], cell: 0.046 },
    { sdf: (x, y, z) => Math.hypot(x, y, z) - 0.4, half: [0.42, 0.42, 0.42], cell: 0.05 },
  ],
  pieces: [0, 1],
  pose: (t, out) => {
    set(out, 0, { ry: t * 0.28, rx: t * 0.11 });
    set(out, 1, { s: 1 + wave(t, 2.8) * 0.07, y: wave(t, 5.6) * 0.03 });
  },
  rest: [0.2, 0, 0.1],
  sway: 0.1,
  size: 0.94,
};

export const GLASS_OBJECTS: readonly GlassObject[] = [brand, uiUx, development, ecommerce, seo, automation];
