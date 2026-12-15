// Magnetic buttons: how far a pill and its round icon lean towards the pointer (client, 15 Dec, after musemind.com).

export type Box = { left: number; top: number; width: number; height: number };
export type Pull = { x: number; y: number };

// The pill leans a share of the pointer's distance from its centre, never more than `max` pixels either way, so a
// wide button (the full-width ones on forms and cards) moves no further than a small one.
export function magnetPull(pointerX: number, pointerY: number, box: Box, strength: number, max: number): Pull {
  const cx = box.left + box.width / 2;
  const cy = box.top + box.height / 2;
  const clamp = (v: number) => Math.max(-max, Math.min(max, v));
  return { x: clamp((pointerX - cx) * strength), y: clamp((pointerY - cy) * strength) };
}

// The box where it was measured on entering, moved by however far the page has scrolled since (Lenis scrolls under a
// still pointer), so the button is never measured again while the pointer stays on it.
export function shiftedBox(box: Box, scrolledBy: number): Box {
  return { ...box, top: box.top - scrolledBy };
}
