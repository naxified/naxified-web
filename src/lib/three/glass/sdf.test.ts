import { describe, expect, it } from "vitest";
import { blend, capsule, lattice, meshSdf, ring, slab, type MeshData, type Sdf } from "./sdf";

const sphere: Sdf = (x, y, z) => Math.hypot(x, y, z) - 1;

// every edge of a closed surface is shared by exactly two triangles, once in each direction
function openEdges({ indices }: MeshData): number {
  const edges = new Map<string, number>();
  for (let t = 0; t < indices.length; t += 3)
    for (let e = 0; e < 3; e++) {
      const a = indices[t + e]!;
      const b = indices[t + ((e + 1) % 3)]!;
      const key = a < b ? `${a}-${b}` : `${b}-${a}`;
      edges.set(key, (edges.get(key) ?? 0) + (a < b ? 1 : -1));
    }
  return [...edges.values()].filter((n) => n !== 0).length;
}

// the volume the triangles enclose: positive only when they face outwards
function volume({ positions: p, indices }: MeshData): number {
  let sum = 0;
  for (let t = 0; t < indices.length; t += 3) {
    const [a, b, c] = [indices[t]! * 3, indices[t + 1]! * 3, indices[t + 2]! * 3];
    sum +=
      p[a]! * (p[b + 1]! * p[c + 2]! - p[b + 2]! * p[c + 1]!) -
      p[a + 1]! * (p[b]! * p[c + 2]! - p[b + 2]! * p[c]!) +
      p[a + 2]! * (p[b]! * p[c + 1]! - p[b + 1]! * p[c]!);
  }
  return sum / 6;
}

describe("distance shapes", () => {
  it("measures a capsule, a ring and a slab", () => {
    expect(capsule([-1, 0, 0], [1, 0, 0], 0.25)(0, 1, 0)).toBeCloseTo(0.75);
    expect(ring(1, 0.2)(1, 0, 0)).toBeCloseTo(-0.2);
    const square = slab(
      [
        [-1, -1],
        [1, -1],
        [1, 1],
        [-1, 1],
      ],
      0.5,
      0.1,
    );
    expect(square(2, 0, 0)).toBeCloseTo(1);
    expect(square(0, 0, 0.25)).toBeCloseTo(0);
    expect(square(0, 0, 0)).toBeLessThan(0);
  });

  it("joins two shapes with a fillet only where they are close", () => {
    expect(blend(1, 3, 0.5)).toBe(1);
    expect(blend(1, 1, 0.5)).toBeLessThan(1);
  });
});

describe("meshSdf", () => {
  it("puts every point on the surface, facing outwards, and closes it", () => {
    const mesh = meshSdf(sphere, [1.2, 1.2, 1.2], 0.1);
    for (let i = 0; i < mesh.positions.length; i += 3) {
      const at = [mesh.positions[i]!, mesh.positions[i + 1]!, mesh.positions[i + 2]!] as const;
      expect(Math.hypot(...at)).toBeCloseTo(1, 3);
      expect(at[0] * mesh.normals[i]! + at[1] * mesh.normals[i + 1]! + at[2] * mesh.normals[i + 2]!).toBeGreaterThan(0.99);
    }
    expect(openEdges(mesh)).toBe(0);
    expect(volume(mesh)).toBeGreaterThan(4);
    expect(volume(mesh)).toBeLessThan(4.3);
  });

  it("closes the lattice too, whose blocks far from the surface are skipped", () => {
    const mesh = meshSdf(lattice(1, 0.14, 0.2), [1.3, 1.3, 1.3], 0.05);
    expect(mesh.indices.length).toBeGreaterThan(9000);
    expect(openEdges(mesh)).toBe(0);
  });
});
