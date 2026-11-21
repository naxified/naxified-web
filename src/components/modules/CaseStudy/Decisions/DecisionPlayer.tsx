"use client";

import { useEffect, useRef } from "react";

// How long each decision stays lit while the review plays itself (ms); the CSS progress line uses it too.
const STEP_MS = 3600;
// After the visitor's pointer or focus leaves, how long before the review picks up again (ms).
const RESUME_MS = 1200;
// The cursor's moves (ms): gliding to a corner, holding the button down, dragging a piece out, letting go.
const GLIDE_MS = 420;
const PRESS_MS = 90;
const DRAG_MS = 380;
const SETTLE_MS = 160;
// Once the first screen is built: the artboard fades into the finished page, then the decision boxes pop in.
const REVEAL_MS = 900;
const BOX_GAP_MS = 220;
// The cursor's name when it is not adding anything.
const IDLE_NAME = "Naxified";

type Rect = { left: number; top: number; width: number; height: number };

// A piece's place on the stage, in % (the pieces and the boxes carry it inline).
function rectOf(el: HTMLElement): Rect {
  const n = (v: string) => Number.parseFloat(v) || 0;
  return { left: n(el.style.left), top: n(el.style.top), width: n(el.style.width), height: n(el.style.height) };
}

// The design review plays itself, built from scratch by a cursor like a designer's in a design tool (asked by
// the client). When the stage first comes into view it shows a blank artboard; a named cursor drags out each
// piece of the first screen in turn (the photo, the top bar, the logo, the menu, the headline, ...), its label
// saying what it adds, and each piece appears as it lets go. Then the artboard gives way to the finished page,
// the decision boxes pop in, and the decisions light up in turn (01, 02, 03, again) with a progress line on
// each card, the cursor clicking each one. The visitor's own hover or focus takes over at once (everything is
// finished, the cursor steps aside) and the review waits while they look. It only runs on screen, and not at
// all with reduced motion, where the finished page and every box simply show.
export function DecisionPlayer({ count }: { count: number }) {
  const anchor = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const section = anchor.current?.closest<HTMLElement>(".gd");
    const stage = section?.querySelector<HTMLElement>(".gd-st");
    const screen = section?.querySelector<HTMLElement>(".gd-sc");
    const cursor = section?.querySelector<HTMLElement>(".gd-cur");
    const label = cursor?.querySelector<HTMLElement>("b");
    const drag = section?.querySelector<HTMLElement>(".gd-drag");
    if (!section || !stage || !screen || !cursor || !label || !drag) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const layers = [...screen.querySelectorAll<HTMLElement>(".gd-ly")];
    const boxes = [...screen.querySelectorAll<HTMLElement>(".gd-b")];
    section.classList.add("auto");
    section.style.setProperty("--gd-step", `${STEP_MS}ms`);

    let visible = false;
    let held = false;
    let started = false;
    let on = 0;
    let timer = 0;
    // bumped to cancel whatever sequence is running
    let run = 0;
    const animations = new Set<Animation>();
    const at = { left: 50, top: 50 };

    const wait = (ms: number) => new Promise<void>((done) => (timer = window.setTimeout(done, ms)));
    const play = (el: HTMLElement, frames: Keyframe[], ms: number, easing = "cubic-bezier(0.65, 0, 0.35, 1)") => {
      const animation = el.animate(frames, { duration: ms, easing, fill: "forwards" });
      animations.add(animation);
      return animation.finished.then(
        () => {
          animations.delete(animation);
          return true;
        },
        () => false,
      );
    };
    const moveTo = (left: number, top: number, ms = GLIDE_MS) => {
      const from = { left: `${at.left}%`, top: `${at.top}%` };
      at.left = left;
      at.top = top;
      return play(cursor, [from, { left: `${left}%`, top: `${top}%` }], ms);
    };
    const press = (down: boolean) => play(cursor, [{ scale: down ? 1 : 0.86 }, { scale: down ? 0.86 : 1 }], PRESS_MS, "ease-out");
    const light = (k: number) => {
      on = k;
      if (k) section.dataset.on = String(k);
      else delete section.dataset.on;
    };
    const built = () => section.classList.contains("built");
    const finishAll = () => {
      layers.forEach((layer) => layer.classList.add("in"));
      boxes.forEach((box) => box.classList.add("in"));
      section.classList.add("built");
      drag.style.opacity = "0";
      label.textContent = IDLE_NAME;
    };

    // drag one piece out, corner to corner, and let go
    const addPiece = async (piece: HTMLElement, live: () => boolean) => {
      const r = rectOf(piece);
      label.textContent = piece.dataset.name ?? IDLE_NAME;
      if (!(await moveTo(r.left, r.top)) || !live()) return false;
      await press(true);
      Object.assign(drag.style, { left: `${r.left}%`, top: `${r.top}%`, width: "0%", height: "0%", opacity: "1" });
      const dragging = play(
        drag,
        [
          { width: "0%", height: "0%" },
          { width: `${r.width}%`, height: `${r.height}%` },
        ],
        DRAG_MS,
      );
      if (!(await moveTo(r.left + r.width, r.top + r.height, DRAG_MS)) || !live()) return false;
      await dragging;
      await press(false);
      piece.classList.add("in");
      drag.style.opacity = "0";
      await wait(SETTLE_MS);
      return live();
    };

    // build the first screen, show the decisions, then light them in turn, until cancelled
    const perform = async (token: number) => {
      const live = () => token === run;
      if (!built()) {
        for (const layer of layers) {
          if (layer.classList.contains("in")) continue;
          if (!(await addPiece(layer, live))) return;
        }
        label.textContent = IDLE_NAME;
        section.classList.add("built");
        await wait(REVEAL_MS);
        if (!live()) return;
        for (const box of boxes) {
          box.classList.add("in");
          await wait(BOX_GAP_MS);
          if (!live()) return;
        }
      }
      // the review: each decision lit in turn, the cursor clicking its first box
      for (;;) {
        const k = (on % count) + 1;
        const box = boxes.find((b) => b.dataset.k === String(k));
        if (box) {
          const r = rectOf(box);
          if (!(await moveTo(r.left + r.width * 0.72, r.top + r.height * 0.62)) || !live()) return;
          await press(true);
          await press(false);
        }
        if (!live()) return;
        light(k);
        await wait(STEP_MS - GLIDE_MS);
        if (!live()) return;
      }
    };

    const stop = () => {
      run++;
      window.clearTimeout(timer);
      animations.forEach((a) => a.cancel());
      animations.clear();
      // keep the cursor where it was left, without the cancelled animation's position
      Object.assign(cursor.style, { left: `${at.left}%`, top: `${at.top}%`, scale: "1" });
      drag.style.opacity = "0";
      light(0);
    };
    const resume = (delay: number) => {
      stop();
      if (!visible || held) return;
      const token = run;
      timer = window.setTimeout(() => void perform(token), delay);
    };

    const seen = new IntersectionObserver(
      ([entry]) => {
        visible = Boolean(entry?.isIntersecting);
        if (!visible) return stop();
        resume(started ? RESUME_MS : 400);
        started = true;
      },
      { threshold: 0.35 },
    );
    seen.observe(stage);

    // the visitor's pointer or keyboard takes over: everything is finished and the cursor steps aside
    const hold = () => {
      held = true;
      stop();
      finishAll();
      section.classList.add("hold");
    };
    const release = () => {
      held = false;
      section.classList.remove("hold");
      resume(RESUME_MS);
    };
    stage.addEventListener("pointerenter", hold);
    stage.addEventListener("pointerleave", release);
    stage.addEventListener("focusin", hold);
    stage.addEventListener("focusout", release);

    return () => {
      seen.disconnect();
      stop();
      stage.removeEventListener("pointerenter", hold);
      stage.removeEventListener("pointerleave", release);
      stage.removeEventListener("focusin", hold);
      stage.removeEventListener("focusout", release);
      section.classList.remove("auto", "built", "hold");
      layers.forEach((layer) => layer.classList.remove("in"));
      boxes.forEach((box) => box.classList.remove("in"));
      label.textContent = IDLE_NAME;
    };
  }, [count]);

  return <span ref={anchor} hidden />;
}
