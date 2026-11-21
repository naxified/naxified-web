// The arithmetic behind a block that tilts towards the pointer, kept free of the DOM so it can be tested.

const clamp = (value: number, min: number, max: number) => Math.min(max, Math.max(min, value));

// How far to turn a block (degrees) for a pointer at (x, y) inside a box of width × height: the side under the
// pointer comes towards the viewer, up to `max` at the edges, nothing at the centre.
export function tiltToward(x: number, y: number, width: number, height: number, max = 10): { rotateX: number; rotateY: number } {
  const dx = clamp(x / Math.max(1, width), 0, 1) - 0.5;
  const dy = clamp(y / Math.max(1, height), 0, 1) - 0.5;
  return { rotateX: -dy * 2 * max, rotateY: dx * 2 * max };
}
