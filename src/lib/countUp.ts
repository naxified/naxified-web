// A number counting up to its value: where it stands at `progress` (0..1) of the count, easing out so it slows
// as it lands, always a whole number and never past the target.
export function countValue(from: number, to: number, progress: number): number {
  const p = Math.min(1, Math.max(0, progress));
  const eased = 1 - (1 - p) ** 3;
  return Math.round(from + (to - from) * eased);
}
