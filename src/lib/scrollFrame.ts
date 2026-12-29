import { gsap } from "@/lib/gsap";

// A listener reads the page (rects, offsets) and may return the writes it wants made (styles, classes). All
// listeners read first and write after, so the page is laid out once per frame, not once per section.
type Listener = () => void | (() => void);

const listeners = new Set<Listener>();
let lastY = Number.NaN;
let dirty = true;
let running = false;

// Runs on GSAP's ticker, after the smooth scroll has moved the page for this frame (SmoothScroll adds Lenis to the
// ticker first). So a section that follows the scroll (pins, piles, rolling lists) draws in the same frame as the
// page moved, not one frame behind it: that one-frame lag was what made pinned sections shiver while scrolling.
const tick = () => {
  const y = window.scrollY;
  if (y === lastY && !dirty) return;
  lastY = y;
  dirty = false;
  const writes: Array<() => void> = [];
  for (const listener of listeners) {
    const write = listener();
    if (write) writes.push(write);
  }
  for (const write of writes) write();
};
const markDirty = () => {
  dirty = true;
};

// Calls the listener on every frame where the page has scrolled or resized, in step with the smooth scroll.
// Returns the function that stops it. One shared ticker serves every section on the page.
export function onScrollFrame(listener: Listener): () => void {
  listeners.add(listener);
  if (!running) {
    running = true;
    window.addEventListener("resize", markDirty);
    gsap.ticker.add(tick);
  }
  return () => {
    listeners.delete(listener);
    if (!listeners.size && running) {
      running = false;
      window.removeEventListener("resize", markDirty);
      gsap.ticker.remove(tick);
    }
  };
}

// How the page moves when a control sends it somewhere (a tab of a pinned section): it glides, or jumps for a visitor who
// asks for less motion. Said each time, because the page itself has no scroll-behavior (globals.css).
export function glide(): ScrollBehavior {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth";
}
