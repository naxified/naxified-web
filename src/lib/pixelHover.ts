// The arithmetic behind the pixel hover over pictures, kept free of the DOM so it can be tested.

const clamp = (value: number, min: number, max: number) => Math.min(max, Math.max(min, value));

// A value that closes the gap to its target by `share` every 60th of a second, over `ms`: the same speed on a 60Hz
// and a 144Hz screen.
export function easeShare(share: number, ms: number): number {
  return 1 - Math.pow(1 - clamp(share, 0, 1), Math.max(0, ms) / (1000 / 60));
}

// The size of one square and how far round the pointer they move, from the picture's drawn size: twenty squares
// across its short side, and three tenths of it. Capped, so a full-width scene keeps squares of a sensible size.
export function pixelGrid(width: number, height: number): { cell: number; radius: number } {
  const short = clamp(Math.min(width, height), 1, 800);
  return { cell: Math.max(8, short / 20), radius: short * 0.3 };
}

// How far the squares are really pulled: nearly all of a small pull, and never more than 15% of the picture's short
// side. The gap to the pointer is in px, so without this a quick mouse wiped a small portrait's whole face away.
export function limitPull(x: number, y: number, width: number, height: number): { x: number; y: number } {
  const length = Math.hypot(x, y);
  if (!length) return { x: 0, y: 0 };
  const most = clamp(Math.min(width, height), 1, 800) * 0.15;
  const share = (most * Math.tanh(length / most)) / length;
  return { x: x * share, y: y * share };
}

// The top of the part of a very tall picture (a full page screenshot) the effect draws, following the pointer.
export function windowTop(pointerY: number, height: number, windowHeight: number): number {
  return clamp(Math.round(pointerY - windowHeight / 2), 0, Math.max(0, height - windowHeight));
}

// Which part of a file (natural size) an <img> shows: all of it, or what object-fit: cover leaves. `position` is
// the computed object-position ("50% 0%"); lengths other than percentages count as centred.
export function shownPart(naturalWidth: number, naturalHeight: number, width: number, height: number, fit: string, position: string) {
  if (fit !== "cover") return { x: 0, y: 0, w: naturalWidth, h: naturalHeight };
  const scale = Math.max(width / naturalWidth, height / naturalHeight);
  const w = Math.min(naturalWidth, width / scale);
  const h = Math.min(naturalHeight, height / scale);
  const [px = 0.5, py = 0.5] = position.split(" ").map((part) => (part.endsWith("%") ? parseFloat(part) / 100 : 0.5));
  return { x: (naturalWidth - w) * px, y: (naturalHeight - h) * py, w, h };
}
