// The arithmetic behind a grid whose lines and cells catch a light (CellLight), kept free of the DOM so it can be
// tested.

type Box = { left: number; top: number; width: number; height: number };

const clamp = (value: number, min: number, max: number) => Math.min(max, Math.max(min, value));

// How lit a cell is (0..1) by a light at (x, y): fully inside the cell, then fading to nothing `radius` pixels
// beyond its edge.
export function nearness(x: number, y: number, box: Box, radius: number): number {
  const dx = Math.max(box.left - x, 0, x - (box.left + box.width));
  const dy = Math.max(box.top - y, 0, y - (box.top + box.height));
  const distance = Math.hypot(dx, dy);
  return clamp(1 - distance / Math.max(1, radius), 0, 1);
}

const easeInOut = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2);

// Where the light is at time t (0..1) of the pass it makes when the grid comes into view: in from beyond the left
// edge, slightly downhill, and out beyond the right edge, slow at both ends.
export function sweepPoint(t: number, width: number, height: number): { x: number; y: number } {
  const p = easeInOut(clamp(t, 0, 1));
  return { x: (-0.15 + 1.3 * p) * width, y: (0.3 + 0.4 * p) * height };
}
