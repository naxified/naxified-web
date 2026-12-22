// Shapes for the Services menu's glass objects, written as distance functions (how far a point is from the surface,
// negative inside) and turned into meshes once, in the browser, so no model file has to be downloaded. Distance
// functions melt into each other (`blend`), which is what gives the glass its poured, rounded look. Pure arithmetic,
// no Three.js here, so it is tested on its own (sdf.test.ts).

export type Sdf = (x: number, y: number, z: number) => number;
export type Vec = readonly [number, number, number];
export type MeshData = { positions: Float32Array; normals: Float32Array; indices: Uint32Array };

// Two distances joined with a fillet `k` wide.
export function blend(a: number, b: number, k: number): number {
  const h = Math.max(k - Math.abs(a - b), 0) / k;
  return Math.min(a, b) - h * h * k * 0.25;
}

export function capsule(a: Vec, b: Vec, radius: number): Sdf {
  const [ax, ay, az] = a;
  const bx = b[0] - ax;
  const by = b[1] - ay;
  const bz = b[2] - az;
  const length2 = bx * bx + by * by + bz * bz || 1;
  return (x, y, z) => {
    const px = x - ax;
    const py = y - ay;
    const pz = z - az;
    const t = Math.min(1, Math.max(0, (px * bx + py * by + pz * bz) / length2));
    return Math.hypot(px - bx * t, py - by * t, pz - bz * t) - radius;
  };
}

// A ring lying in the xy plane.
export function ring(radius: number, tube: number): Sdf {
  return (x, y, z) => Math.hypot(Math.hypot(x, y) - radius, z) - tube;
}

// A flat outline given `depth` and edges rounded by `round`. The outline is the finished size, the rounding inside it.
export function slab(outline: readonly (readonly [number, number])[], depth: number, round: number): Sdf {
  const count = outline.length;
  return (x, y, z) => {
    let nearest = Infinity;
    let inside = false;
    for (let i = 0, j = count - 1; i < count; j = i++) {
      const [ix, iy] = outline[i]!;
      const [jx, jy] = outline[j]!;
      const ex = jx - ix;
      const ey = jy - iy;
      const wx = x - ix;
      const wy = y - iy;
      const t = Math.min(1, Math.max(0, (wx * ex + wy * ey) / (ex * ex + ey * ey)));
      const dx = wx - ex * t;
      const dy = wy - ey * t;
      nearest = Math.min(nearest, dx * dx + dy * dy);
      if (iy > y !== jy > y && x < ((jx - ix) * (y - iy)) / (jy - iy) + ix) inside = !inside;
    }
    const flat = (inside ? -1 : 1) * Math.sqrt(nearest) + round;
    const deep = Math.abs(z) - depth / 2 + round;
    return Math.min(Math.max(flat, deep), 0) + Math.hypot(Math.max(flat, 0), Math.max(deep, 0)) - round;
  };
}

// The edges of an icosahedron as struts of `thick` that melt together where they meet: a round lattice.
export function lattice(radius: number, thick: number, melt: number): Sdf {
  const g = (1 + Math.sqrt(5)) / 2;
  const scale = radius / Math.hypot(1, g);
  const corners: Vec[] = [];
  for (const a of [-scale, scale]) for (const b of [-g * scale, g * scale]) corners.push([0, a, b], [a, b, 0], [b, 0, a]);
  const struts: Sdf[] = [];
  corners.forEach((p, i) =>
    corners.slice(i + 1).forEach((q) => {
      if (Math.hypot(p[0] - q[0], p[1] - q[1], p[2] - q[2]) < scale * 2.01) struts.push(capsule(p, q, thick));
    }),
  );
  return (x, y, z) => struts.reduce((d, strut) => blend(d, strut(x, y, z), melt), 1e3);
}

// How many cells a block is wide: a block whose middle is far from the surface is skipped whole.
const BLOCK = 4;

// The surface as triangles (surface nets): one point in every cell the surface crosses, joined to its neighbours, each
// with the surface's own direction, so it is smooth however coarse the cells are. `half` is half the box around the
// shape, `cell` the size of a cell.
export function meshSdf(sdf: Sdf, half: Vec, cell: number): MeshData {
  const blocks = half.map((h) => Math.ceil((2 * h) / cell / BLOCK) + 1);
  const [bx, by, bz] = blocks as [number, number, number];
  const nx = bx * BLOCK + 1;
  const ny = by * BLOCK + 1;
  const nz = bz * BLOCK + 1;
  const ox = (-(nx - 1) * cell) / 2;
  const oy = (-(ny - 1) * cell) / 2;
  const oz = (-(nz - 1) * cell) / 2;
  const at = (i: number, j: number, k: number) => i + nx * (j + ny * k);
  const values = new Float32Array(nx * ny * nz).fill(NaN);
  const active: [number, number, number][] = [];
  const reach = cell * BLOCK * 0.5 * Math.sqrt(3) + cell;

  for (let k = 0; k < bz; k++)
    for (let j = 0; j < by; j++)
      for (let i = 0; i < bx; i++) {
        const middle = sdf(ox + (i + 0.5) * BLOCK * cell, oy + (j + 0.5) * BLOCK * cell, oz + (k + 0.5) * BLOCK * cell);
        if (Math.abs(middle) > reach) continue;
        active.push([i * BLOCK, j * BLOCK, k * BLOCK]);
        for (let c = k * BLOCK; c <= (k + 1) * BLOCK; c++)
          for (let b = j * BLOCK; b <= (j + 1) * BLOCK; b++)
            for (let a = i * BLOCK; a <= (i + 1) * BLOCK; a++) {
              const n = at(a, b, c);
              if (Number.isNaN(values[n]!)) values[n] = sdf(ox + a * cell, oy + b * cell, oz + c * cell);
            }
      }

  const positions: number[] = [];
  const normals: number[] = [];
  const indices: number[] = [];
  const points = new Int32Array(values.length).fill(-1);
  const step = cell * 0.25;

  for (const [ai, aj, ak] of active)
    for (let k = ak; k < ak + BLOCK; k++)
      for (let j = aj; j < aj + BLOCK; j++)
        for (let i = ai; i < ai + BLOCK; i++) {
          let crossings = 0;
          let sx = 0;
          let sy = 0;
          let sz = 0;
          // the cell's twelve edges: from each corner along each axis it can still go up
          for (let corner = 0; corner < 8; corner++) {
            const a = corner & 1;
            const b = (corner >> 1) & 1;
            const c = corner >> 2;
            const from = values[at(i + a, j + b, k + c)]!;
            for (let axis = 0; axis < 3; axis++) {
              if ((corner >> axis) & 1) continue;
              const to = values[at(i + a + (axis === 0 ? 1 : 0), j + b + (axis === 1 ? 1 : 0), k + c + (axis === 2 ? 1 : 0))]!;
              if (from < 0 === to < 0) continue;
              const t = from / (from - to);
              sx += a + (axis === 0 ? t : 0);
              sy += b + (axis === 1 ? t : 0);
              sz += c + (axis === 2 ? t : 0);
              crossings++;
            }
          }
          if (!crossings) continue;
          let x = ox + (i + sx / crossings) * cell;
          let y = oy + (j + sy / crossings) * cell;
          let z = oz + (k + sz / crossings) * cell;
          let gx = sdf(x + step, y, z) - sdf(x - step, y, z);
          let gy = sdf(x, y + step, z) - sdf(x, y - step, z);
          let gz = sdf(x, y, z + step) - sdf(x, y, z - step);
          const size = Math.hypot(gx, gy, gz) || 1;
          gx /= size;
          gy /= size;
          gz /= size;
          // put the point on the surface itself
          const off = sdf(x, y, z);
          x -= gx * off;
          y -= gy * off;
          z -= gz * off;
          points[at(i, j, k)] = positions.length / 3;
          positions.push(x, y, z);
          normals.push(gx, gy, gz);
        }

  // a square across every grid edge the surface crosses, from the four cells round it
  const quad = (a: number, b: number, c: number, d: number, flip: boolean) => {
    const [p, q, r, s] = [points[a]!, points[b]!, points[c]!, points[d]!];
    if (p < 0 || q < 0 || r < 0 || s < 0) return;
    if (flip) indices.push(p, r, q, p, s, r);
    else indices.push(p, q, r, p, r, s);
  };
  for (const [ai, aj, ak] of active)
    for (let k = ak; k < ak + BLOCK; k++)
      for (let j = aj; j < aj + BLOCK; j++)
        for (let i = ai; i < ai + BLOCK; i++) {
          const n = at(i, j, k);
          const inside = values[n]! < 0;
          if (j && k && inside !== values[at(i + 1, j, k)]! < 0) quad(at(i, j - 1, k - 1), at(i, j, k - 1), n, at(i, j - 1, k), !inside);
          if (i && k && inside !== values[at(i, j + 1, k)]! < 0) quad(at(i - 1, j, k - 1), at(i - 1, j, k), n, at(i, j, k - 1), !inside);
          if (i && j && inside !== values[at(i, j, k + 1)]! < 0) quad(at(i - 1, j - 1, k), at(i, j - 1, k), n, at(i - 1, j, k), !inside);
        }

  return { positions: new Float32Array(positions), normals: new Float32Array(normals), indices: new Uint32Array(indices) };
}
