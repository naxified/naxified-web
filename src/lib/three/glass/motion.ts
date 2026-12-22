// The easing of everything that answers the visitor in the glass scene: a critically damped spring, so a value starts
// and stops softly, never overshoots, and can be sent somewhere else halfway without a jump. Exact for any frame
// length, so it moves the same at 60 and at 144 frames a second.
export type Spring = { value: number; speed: number };

export function follow(spring: Spring, target: number, stiffness: number, dt: number): number {
  const away = spring.value - target;
  const push = spring.speed + stiffness * away;
  const decay = Math.exp(-stiffness * dt);
  spring.value = target + (away + push * dt) * decay;
  spring.speed = (spring.speed - stiffness * push * dt) * decay;
  return spring.value;
}
