"use client";

import { useEffect, useRef } from "react";

// How long each decision stays lit while the review plays itself (ms); the CSS progress line uses it too.
const STEP_MS = 3600;
// After the visitor's pointer or focus leaves, how long before the review picks up again (ms).
const RESUME_MS = 1200;
// The cursor's moves (ms).
const GLIDE_MS = 380;
const PRESS_MS = 90;
const CARRY_MS = 640;
const DRAW_MS = 360;
const SETTLE_MS = 140;
// Typing a line of text: a base time plus a little per % of the screen's width it spans, capped (ms).
const TYPE_BASE_MS = 220;
const TYPE_PER_PCT_MS = 13;
const TYPE_MAX_MS = 900;
// Once the screen is built: the artboard gives way to the finished page, then the decision boxes pop in.
const REVEAL_MS = 900;
const BOX_GAP_MS = 220;
// How much of the review window must be on screen before the cursor starts from scratch, as a share of
// the window, or of the screen when the window is taller than the screen (asked by the client: it starts work
// only once the visitor has arrived at the section, not as its edge scrolls in).
const IN_VIEW = 0.6;
// The cursor's name when it is not adding anything.
const IDLE_NAME = "Naxified";
const LINEAR = "linear";

type Rect = { left: number; top: number; width: number; height: number };

// An object's place on the stage, in % (the objects and the boxes carry it inline).
function rectOf(el: HTMLElement): Rect {
  const n = (v: string) => Number.parseFloat(v) || 0;
  return { left: n(el.style.left), top: n(el.style.top), width: n(el.style.width), height: n(el.style.height) };
}

// The design review plays itself, built from scratch the way a designer builds a screen (asked by the client).
// The review window starts as a blank white artboard. A named cursor adds the first screen one object at a
// time, top to bottom: it carries each image in as a file and drops it in place (the background photo, then
// the logo), clicks each piece of text in and types it (the top bar, the eyebrow, the headline, the intro), and
// draws each shape and fills it (the menu, the buttons, the review card), its label naming what it adds. Then
// the artboard gives way to the finished page, the decision boxes pop in, and the decisions light up in turn
// (01, 02, 03, again) with a progress line on each card, the cursor clicking each one. The mouse never stops
// the build (asked by the client); once it is done, moving the mouse onto a decision card pauses the turns so
// that card's decision shows alone, and moving off picks them up again. Keyboard focus finishes the build at
// once, so a focused card can light its boxes. Every visit starts from the blank artboard once most of the
// window is on screen; leaving the section wipes it back. It does not run at all with reduced motion, where
// the finished page shows.
export function DecisionPlayer({ count }: { count: number }) {
  const anchor = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const section = anchor.current?.closest<HTMLElement>(".gd");
    const stage = section?.querySelector<HTMLElement>(".gd-st");
    const screen = section?.querySelector<HTMLElement>(".gd-sc");
    const cursor = section?.querySelector<HTMLElement>(".gd-cur");
    const label = cursor?.querySelector<HTMLElement>("b");
    const chip = cursor?.querySelector<HTMLElement>(".chip");
    const drag = section?.querySelector<HTMLElement>(".gd-drag");
    if (!section || !stage || !screen || !cursor || !label || !chip || !drag) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const objects = [...screen.querySelectorAll<HTMLElement>(".gd-ly")];
    const boxes = [...screen.querySelectorAll<HTMLElement>(".gd-b")];
    section.classList.add("auto");
    section.style.setProperty("--gd-step", `${STEP_MS}ms`);

    let visible = false;
    let held = false;
    let on = 0;
    let timer = 0;
    // bumped to cancel whatever sequence is running
    let run = 0;
    const animations = new Set<Animation>();
    const at = { left: 50, top: 50 };

    const wait = (ms: number) => new Promise<void>((done) => (timer = window.setTimeout(done, ms)));
    // runs a Web Animation and, when it ends, keeps its last frame as the element's own style
    const play = (el: HTMLElement, frames: Keyframe[], ms: number, easing = "cubic-bezier(0.65, 0, 0.35, 1)") => {
      const animation = el.animate(frames, { duration: ms, easing, fill: "forwards" });
      animations.add(animation);
      return animation.finished.then(
        () => {
          animations.delete(animation);
          animation.commitStyles();
          animation.cancel();
          return true;
        },
        () => false,
      );
    };
    const jumpTo = (left: number, top: number) => {
      at.left = left;
      at.top = top;
      Object.assign(cursor.style, { left: `${left}%`, top: `${top}%` });
    };
    const moveTo = (left: number, top: number, ms = GLIDE_MS, easing?: string) => {
      const from = { left: `${at.left}%`, top: `${at.top}%` };
      at.left = left;
      at.top = top;
      return play(cursor, [from, { left: `${left}%`, top: `${top}%` }], ms, easing);
    };
    const press = (down: boolean) => play(cursor, [{ scale: down ? 1 : 0.86 }, { scale: down ? 0.86 : 1 }], PRESS_MS, "ease-out");
    const click = async () => (await press(true)) && press(false);
    const light = (k: number) => {
      on = k;
      if (k) section.dataset.on = String(k);
      else delete section.dataset.on;
    };
    const built = () => section.classList.contains("built");
    const settle = (object: HTMLElement) => {
      object.classList.remove("typing");
      object.style.clipPath = "";
      object.classList.add("in");
    };
    const finishAll = () => {
      objects.forEach(settle);
      boxes.forEach((box) => box.classList.add("in"));
      section.classList.add("built");
      cursor.classList.remove("carry");
      drag.style.opacity = "0";
      label.textContent = IDLE_NAME;
    };

    // an image: picked up as a file just outside the artboard, carried in and dropped in place
    const dropImage = async (object: HTMLElement, r: Rect, live: () => boolean) => {
      const x = r.left + r.width / 2;
      const y = r.top + r.height / 2;
      chip.textContent = object.dataset.file ?? object.dataset.name ?? "";
      jumpTo(x < 50 ? -3 : 103, Math.min(Math.max(y, 12), 88));
      cursor.classList.add("carry");
      if (!(await moveTo(x, y, CARRY_MS)) || !live()) return false;
      await click();
      cursor.classList.remove("carry");
      settle(object);
      return true;
    };
    // text: clicked in at its start, then typed out left to right, the cursor riding the caret
    const typeText = async (object: HTMLElement, r: Rect, live: () => boolean) => {
      const y = r.top + r.height / 2;
      if (!(await moveTo(r.left, y)) || !live()) return false;
      await click();
      if (!live()) return false;
      const ms = Math.min(TYPE_MAX_MS, TYPE_BASE_MS + r.width * TYPE_PER_PCT_MS);
      object.style.clipPath = "inset(0 100% 0 0)";
      object.classList.add("typing");
      const typed = play(object, [{ clipPath: "inset(0 100% 0 0)" }, { clipPath: "inset(0 0% 0 0)" }], ms, LINEAR);
      const rode = moveTo(r.left + r.width, y, ms, LINEAR);
      if (!(await typed) || !(await rode) || !live()) return false;
      settle(object);
      return true;
    };
    // a shape: drawn out corner to corner, then filled
    const drawShape = async (object: HTMLElement, r: Rect, live: () => boolean) => {
      if (!(await moveTo(r.left, r.top)) || !live()) return false;
      await press(true);
      Object.assign(drag.style, { left: `${r.left}%`, top: `${r.top}%`, width: "0%", height: "0%", opacity: "1" });
      const drawing = play(
        drag,
        [
          { width: "0%", height: "0%" },
          { width: `${r.width}%`, height: `${r.height}%` },
        ],
        DRAW_MS,
      );
      if (!(await moveTo(r.left + r.width, r.top + r.height, DRAW_MS)) || !live()) return false;
      await drawing;
      await press(false);
      settle(object);
      drag.style.opacity = "0";
      return true;
    };

    const addObject = async (object: HTMLElement, live: () => boolean) => {
      const r = rectOf(object);
      label.textContent = object.dataset.name ?? IDLE_NAME;
      const kind = object.dataset.kind;
      const done = kind === "image" ? await dropImage(object, r, live) : kind === "text" ? await typeText(object, r, live) : await drawShape(object, r, live);
      if (!done || !live()) return false;
      await wait(SETTLE_MS);
      return live();
    };

    // build the screen, show the decisions, then light them in turn, until cancelled
    const perform = async (token: number) => {
      const live = () => token === run;
      if (!built()) {
        for (const object of objects) {
          if (object.classList.contains("in")) continue;
          if (!(await addObject(object, live))) return;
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
          await click();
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
      // keep the cursor where it was left; an object caught half typed starts again next time
      Object.assign(cursor.style, { left: `${at.left}%`, top: `${at.top}%`, scale: "1" });
      cursor.classList.remove("carry");
      drag.style.opacity = "0";
      objects.forEach((object) => {
        if (object.classList.contains("in")) return;
        object.classList.remove("typing");
        object.style.clipPath = "";
      });
      light(0);
    };
    const resume = (delay: number) => {
      stop();
      if (!visible || held) return;
      const token = run;
      timer = window.setTimeout(() => void perform(token), delay);
    };

    // back to the blank artboard, so the next visit watches the whole build again (asked by the client)
    const reset = () => {
      stop();
      held = false;
      section.classList.remove("built", "hold");
      objects.forEach((object) => {
        object.classList.remove("in", "typing");
        object.style.clipPath = "";
      });
      boxes.forEach((box) => box.classList.remove("in"));
      cursor.classList.remove("carry");
      label.textContent = IDLE_NAME;
      jumpTo(50, 50);
    };

    // Each visit starts from scratch: the build begins once most of the window is on screen, and everything is
    // wiped back to the blank artboard only once the window has left the screen altogether, so reading the
    // decision cards under it never undoes it.
    const seen = new IntersectionObserver(
      ([entry]) => {
        if (!entry) return;
        if (!entry.isIntersecting) {
          if (visible) reset();
          visible = false;
          return;
        }
        const room = Math.min(entry.boundingClientRect.height, entry.rootBounds?.height ?? window.innerHeight);
        if (visible || entry.intersectionRect.height < room * IN_VIEW) return;
        visible = true;
        resume(500);
      },
      { threshold: Array.from({ length: 21 }, (_, i) => i / 20) },
    );
    seen.observe(screen);

    // The mouse never stops the build (asked by the client). Once it is done, really moving the mouse onto a
    // decision card pauses the turns, so that card's decision shows alone, and leaving the cards resumes them.
    // A move counts only when the pointer itself moved: when the page scrolls under a resting mouse the
    // browser reports pointer events too, and those must not pause anything. Keyboard focus finishes the build
    // at once and pauses it, so a focused card can light its boxes.
    const list = section.querySelector<HTMLElement>(".gd-ls");
    const last = { x: Number.NaN, y: Number.NaN };
    const hold = (finish: boolean) => {
      held = true;
      stop();
      if (finish) finishAll();
      section.classList.add("hold");
    };
    const release = () => {
      if (!held) return;
      held = false;
      section.classList.remove("hold");
      resume(RESUME_MS);
    };
    const onMove = (event: PointerEvent) => {
      const moved = event.clientX !== last.x || event.clientY !== last.y;
      last.x = event.clientX;
      last.y = event.clientY;
      if (moved && event.pointerType === "mouse" && !held && built()) hold(false);
    };
    const track = (event: PointerEvent) => {
      last.x = event.clientX;
      last.y = event.clientY;
    };
    const onFocus = () => hold(true);
    list?.addEventListener("pointermove", onMove);
    list?.addEventListener("pointerleave", release);
    window.addEventListener("pointermove", track, { passive: true });
    stage.addEventListener("focusin", onFocus);
    stage.addEventListener("focusout", release);

    return () => {
      seen.disconnect();
      stop();
      list?.removeEventListener("pointermove", onMove);
      list?.removeEventListener("pointerleave", release);
      window.removeEventListener("pointermove", track);
      stage.removeEventListener("focusin", onFocus);
      stage.removeEventListener("focusout", release);
      section.classList.remove("auto", "built", "hold");
      objects.forEach((object) => object.classList.remove("in", "typing"));
      boxes.forEach((box) => box.classList.remove("in"));
      label.textContent = IDLE_NAME;
    };
  }, [count]);

  return <span ref={anchor} hidden />;
}
