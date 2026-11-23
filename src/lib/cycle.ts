// Step through `count` items and wrap at both ends: the service tabs and the review carousel.
export function cycle(current: number, step: number, count: number): number {
  if (count <= 0) return 0;
  return (((current + step) % count) + count) % count;
}

// The tab a key moves to in a row of `count` tabs (WAI-ARIA tabs pattern): the arrows step and wrap, Home and End
// jump to the ends. Any other key moves nowhere (null). The SEO & AEO plan picker.
export function tabForKey(current: number, key: string, count: number): number | null {
  if (count <= 0) return null;
  if (key === "Home") return 0;
  if (key === "End") return count - 1;
  if (key === "ArrowRight" || key === "ArrowDown") return cycle(current, 1, count);
  if (key === "ArrowLeft" || key === "ArrowUp") return cycle(current, -1, count);
  return null;
}
