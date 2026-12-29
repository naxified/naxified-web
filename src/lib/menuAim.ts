export type Point = { x: number; y: number };
export type Box = { left: number; top: number; bottom: number };

// Whether a mouse going from one point to the next is on its way to a panel at its right: the line it is drawing
// reaches the panel's left edge somewhere between its top and its bottom. The Services menu waits a little longer
// before it changes service while this is so, because the rows passed on the way are not what is being pointed at.
export function headsFor(from: Point, to: Point, panel: Box): boolean {
  if (to.x <= from.x || to.x >= panel.left) return false;
  const y = from.y + ((to.y - from.y) * (panel.left - from.x)) / (to.x - from.x);
  return y >= panel.top && y <= panel.bottom;
}
