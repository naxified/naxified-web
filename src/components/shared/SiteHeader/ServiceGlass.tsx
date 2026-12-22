"use client";

import { useEffect, useEffectEvent, useRef } from "react";
import { gsap } from "@/lib/gsap";
import { giveUpGlassScene, loadGlassScene, type GlassScene } from "./glassScene";

// Sharper than this can't be told apart on glass, and costs the graphics card.
const MAX_RATIO = 2;
// If the first frames take longer than this on average, the drawing is made at one pixel per pixel instead; if they
// still take longer than the second, this computer gets the photo: a stutter is worse.
const SLOW_FRAME_MS = 24;
const TOO_SLOW_FRAME_MS = 45;
const FRAMES_TIMED = 40;
// The first frames also carry the menu opening and the shapes going to the graphics card, so they are not counted.
const FRAMES_SKIPPED = 20;
const LONGEST_COUNTED_MS = 120;

// The right of the Services menu (client request, 22 Dec: something 3D that moves very smoothly in place of the photo,
// for the service being shown, with Three.js, only on PC): six glass objects, drawn by src/lib/three/glass/. The one
// shown floats and turns slowly, leans towards the pointer, and gives way to the next in one movement. It is only
// drawn while the menu is open, on GSAP's clock. With reduced motion it is a still picture of the object.
export function ServiceGlass({ shown, onFail }: { shown: number; onFail: () => void }) {
  const host = useRef<HTMLDivElement>(null);
  const scene = useRef<GlassScene | null>(null);
  const present = useRef<() => void>(() => {});
  const fail = useEffectEvent(() => {
    giveUpGlassScene();
    onFail();
  });

  // the service being pointed at: its object, as soon as it is made
  const wanted = useRef(shown);
  useEffect(() => {
    wanted.current = shown;
    present.current();
  }, [shown]);

  useEffect(() => {
    const box = host.current;
    const menu = box?.parentElement;
    if (!box || !menu) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let gone = false;
    let ratio = Math.min(window.devicePixelRatio || 1, MAX_RATIO);
    let frames = -FRAMES_SKIPPED;
    let spent = 0;

    const size = () => {
      scene.current?.stage.resize(box.clientWidth, box.clientHeight, ratio);
      if (reduced) scene.current?.stage.freeze();
    };
    const tick = (_time: number, delta: number) => {
      const stage = scene.current?.stage;
      if (!stage) return;
      stage.frame(delta / 1000);
      if (frames === FRAMES_TIMED) return;
      if (++frames <= 0) return;
      // a tab left and come back to is one long frame, not a slow computer
      spent += Math.min(delta, LONGEST_COUNTED_MS);
      if (frames < FRAMES_TIMED) return;
      const average = spent / frames;
      if (ratio > 1 && average > SLOW_FRAME_MS) {
        // draw less, and time it again
        ratio = 1;
        frames = -FRAMES_SKIPPED;
        spent = 0;
        size();
      } else if (average > TOO_SLOW_FRAME_MS) {
        fail();
      }
    };
    const lean = (event: PointerEvent) => {
      const at = box.getBoundingClientRect();
      const reach = (offset: number, half: number) => Math.min(1, Math.max(-1, offset / half));
      // the whole menu moves it: from the far left of the list to the object itself
      scene.current?.stage.point(reach(event.clientX - at.left - at.width / 2, at.width * 1.4), reach(at.top + at.height / 2 - event.clientY, at.height / 2));
    };
    const watcher = new ResizeObserver(size);

    loadGlassScene()
      .then(async (loaded) => {
        const show = () => {
          const index = wanted.current;
          return loaded.object(index).then(() => {
            if (gone || wanted.current !== index) return;
            loaded.stage.show(index);
            if (reduced) loaded.stage.freeze();
          });
        };
        await loaded.object(wanted.current);
        if (gone) return;
        scene.current = loaded;
        loaded.stage.reset();
        box.append(loaded.stage.canvas);
        size();
        await show();
        if (gone) return;
        present.current = () => void show().catch(() => !gone && fail());
        watcher.observe(box);
        if (reduced) return;
        menu.addEventListener("pointermove", lean);
        gsap.ticker.add(tick);
      })
      .catch(() => {
        if (!gone) fail();
      });

    return () => {
      gone = true;
      present.current = () => {};
      gsap.ticker.remove(tick);
      menu.removeEventListener("pointermove", lean);
      watcher.disconnect();
      // the scene is kept for the next time; it only stops being drawn
      if (scene.current?.stage.canvas.parentElement === box) scene.current.stage.canvas.remove();
      scene.current = null;
    };
  }, []);

  return <div className="mm-gl" ref={host} aria-hidden="true" />;
}
