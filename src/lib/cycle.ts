// Step through `count` items and wrap at both ends: the service tabs and the review carousel.
export function cycle(current: number, step: number, count: number): number {
  if (count <= 0) return 0;
  return (((current + step) % count) + count) % count;
}
