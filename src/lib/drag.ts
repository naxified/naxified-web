// Small pieces of the drag handling shared by the video carousel and the marquee rows.

// Below this many pixels a press is a click; above it, a drag.
export const DRAG_PX = 6;
// A drag must travel this far to change the video card.
export const SWIPE_PX = 60;

// Whether a pointer that has moved `dx` pixels is dragging rather than clicking.
export function isDrag(dx: number): boolean {
  return Math.abs(dx) > DRAG_PX;
}

// Which way a released drag moves the carousel: 1 to the next card (dragged left), -1 to the previous one,
// 0 when it did not go far enough.
export function swipeStep(dx: number): -1 | 0 | 1 {
  if (Math.abs(dx) <= SWIPE_PX) return 0;
  return dx < 0 ? 1 : -1;
}

// Keeps a marquee's animation clock inside one loop, whichever way it was dragged.
export function wrapTime(time: number, duration: number): number {
  if (duration <= 0) return 0;
  return ((time % duration) + duration) % duration;
}

// Wheel scrolling inside a self-scrolling preview: the new point on the preview's animation clock for a wheel
// move of `deltaY` pixels, where the animation travels `travelPx` over `durationMs` after `delayMs`. Returns
// null when the preview is already at that end, so the page can scroll on instead.
export function wheelTime(currentMs: number, deltaY: number, travelPx: number, durationMs: number, delayMs: number): number | null {
  if (travelPx <= 0 || durationMs <= 0) return null;
  const start = delayMs;
  const end = delayMs + durationMs;
  const now = Math.min(end, Math.max(start, currentMs));
  if ((deltaY > 0 && now >= end) || (deltaY < 0 && now <= start)) return null;
  return Math.min(end, Math.max(start, now + (deltaY * durationMs) / travelPx));
}
