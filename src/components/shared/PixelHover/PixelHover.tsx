"use client";

import { useEffect } from "react";
import { easeShare, limitPull, pixelGrid, shownPart } from "@/lib/pixelHover";
import { createPixelScene, drawRatio, type PixelScene } from "@/lib/pixelScene";

// Only photos that stand alone, with nothing to click or read on them: the team's portraits and the brand photos, plus
// anything marked data-pixel (client, 29 Dec: "single image jekhane dile ata vlo dekhabe oi sov jaygay rekhe jegula
// ui ux nosto kore oi sov jayga theke ... sorai dio"). Not the video covers (the squares ran round their play
// button), nor a project's website screenshot, whose words they tear apart.
const PHOTOS = ".xt-c, .k3-us, [data-pixel]";
// Smaller pictures are logos, faces and icons.
const MIN_WIDTH = 140;
const MIN_HEIGHT = 100;

// How it moves, from noman.design: the squares are pulled by two fifths of the gap between the pointer and a point
// that trails it slowly, a touch slower still on the way in, and let go quickly when the pointer leaves.
const PULL = 0.4;
const FOLLOW = 0.035;
const FADE_IN = 0.25;
const LET_GO = 0.12;

type Point = { x: number; y: number };
type Slot = {
  scene: PixelScene;
  img: HTMLImageElement | null;
  src: string; // the file it was read from
  width: number; // the picture as drawn when it was read
  height: number;
  ready: boolean; // it is on the graphics card
  client: Point; // the pointer on screen
  trail: Point; // the slow point, in the picture's own px
  ahead: Point; // where the pointer was one move ago
  movedAt: number;
  strength: number;
  over: boolean;
  usedAt: number;
};

// Photos break into small squares that slide along with the mouse (client request, 29 Dec, after the portrait on
// noman.design). One component serves every photo on the site: a canvas is laid over the picture under the mouse,
// for as long as its squares move, and only the moved squares are painted, so at rest every picture is exactly as
// drawn. Mouse and trackpad only, never with reduced motion. Two canvases in all, so moving to the next picture lets
// the last one settle; they are made once, in a quiet moment, and kept from page to page.
export function PixelHover() {
  useEffect(() => {
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (typeof createImageBitmap !== "function") return;

    const slots: Slot[] = [];
    let current: Slot | null = null;
    let lastTarget: EventTarget | null = null;
    let frame = 0;
    let lastTime = 0;
    let stopped = false;

    const eligible = (el: Element): el is HTMLImageElement =>
      el instanceof HTMLImageElement &&
      el.complete &&
      el.naturalWidth > 0 &&
      !el.currentSrc.includes(".svg") &&
      el.offsetWidth >= MIN_WIDTH &&
      el.offsetHeight >= MIN_HEIGHT;

    // The picture under the mouse, also when a caption or a shade of the same card lies over it.
    const pictureAt = (target: Element, x: number, y: number): HTMLImageElement | null => {
      const block = target.closest(PHOTOS);
      if (!block) return null;
      for (const el of document.elementsFromPoint(x, y)) {
        if (block.contains(el) && eligible(el)) return el;
      }
      return null;
    };

    const inPicture = (img: HTMLImageElement, client: Point): Point & { inside: boolean } => {
      const box = img.getBoundingClientRect();
      const x = ((client.x - box.left) / Math.max(1, box.width)) * img.offsetWidth;
      const y = ((client.y - box.top) / Math.max(1, box.height)) * img.offsetHeight;
      return { x, y, inside: x >= 0 && y >= 0 && x <= img.offsetWidth && y <= img.offsetHeight };
    };

    const release = (slot: Slot) => {
      slot.scene.canvas.remove();
      slot.img = null;
      slot.ready = false;
      slot.strength = 0;
      slot.over = false;
      if (current === slot) current = null;
    };

    const addSlot = (): Slot | null => {
      const scene = createPixelScene();
      if (!scene) return null;
      const origin = { x: 0, y: 0 };
      const slot: Slot = {
        scene,
        img: null,
        src: "",
        width: 0,
        height: 0,
        ready: false,
        client: origin,
        trail: origin,
        ahead: origin,
        movedAt: 0,
        strength: 0,
        over: false,
        usedAt: 0,
      };
      slots.push(slot);
      return slot;
    };

    const freeSlot = (): Slot | null => {
      for (let i = slots.length - 1; i >= 0; i--) {
        const slot = slots[i];
        if (slot?.scene.lost()) {
          release(slot);
          slots.splice(i, 1);
        }
      }
      const idle = slots.find((slot) => !slot.img);
      if (idle) return idle;
      if (slots.length < 2) return addSlot();
      const oldest = slots.reduce((a, b) => (a.usedAt <= b.usedAt ? a : b));
      release(oldest);
      return oldest;
    };

    // Reads the shown part of the picture, no bigger than it is drawn, and hands it to the graphics card.
    const load = async (slot: Slot, img: HTMLImageElement) => {
      const { width, height, src } = slot;
      const { objectFit, objectPosition } = getComputedStyle(img);
      try {
        // the file's own size, not naturalWidth: on a sharp screen that is halved to fit the page, and a crop
        // measured with it zoomed in on the picture's corner
        const whole = await createImageBitmap(img);
        const part = shownPart(whole.width, whole.height, width, height, objectFit, objectPosition);
        const scale = Math.min(1, (width * drawRatio()) / part.w);
        const bitmap = await createImageBitmap(whole, part.x, part.y, part.w, part.h, {
          resizeWidth: Math.max(1, Math.round(part.w * scale)),
          resizeHeight: Math.max(1, Math.round(part.h * scale)),
          resizeQuality: "medium",
        });
        whole.close();
        if (!stopped && slot.img === img && slot.src === src) {
          slot.scene.picture(bitmap);
          slot.ready = true;
          wake();
        }
        bitmap.close();
      } catch {
        if (slot.img === img) release(slot); // the picture stays as it is
      }
    };

    const enter = (img: HTMLImageElement, client: Point) => {
      const known = slots.find((slot) => slot.img === img && slot.src === img.currentSrc);
      const slot = known ?? freeSlot();
      if (!slot) return;
      const at = inPicture(img, client);
      if (!known) Object.assign(slot, { img, src: img.currentSrc, width: img.offsetWidth, height: img.offsetHeight });
      Object.assign(slot, { client, trail: at, ahead: at, over: true, usedAt: performance.now(), movedAt: performance.now() });
      current = slot;
      if (!known) void load(slot, img);
      wake();
    };

    const leave = () => {
      if (current) current.over = false;
      current = null;
      wake();
    };

    // One frame of one picture. True while it still moves.
    const step = (slot: Slot, now: number, ms: number): boolean => {
      const { img, scene } = slot;
      if (!img) return false;
      // gone, swapped for another file or resized: the next move of the mouse starts afresh
      if (!img.isConnected || img.currentSrc !== slot.src || img.offsetWidth !== slot.width || img.offsetHeight !== slot.height) {
        release(slot);
        return false;
      }
      const at = inPicture(img, slot.client);
      if (slot.over && !at.inside) {
        slot.over = false;
        if (current === slot) current = null;
      }
      if (slot.over) {
        const share = easeShare(FOLLOW, ms);
        slot.trail = { x: slot.trail.x + (at.x - slot.trail.x) * share, y: slot.trail.y + (at.y - slot.trail.y) * share };
        slot.strength += (1 - slot.strength) * easeShare(FADE_IN, ms);
        if (now - slot.movedAt > 80) slot.ahead = at;
      } else {
        slot.strength -= slot.strength * easeShare(LET_GO, ms);
      }
      const force = PULL * slot.strength;
      const pull = limitPull((slot.trail.x - slot.ahead.x) * force, (slot.trail.y - slot.ahead.y) * force, slot.width, slot.height);
      const still = Math.hypot(pull.x, pull.y) < 0.2;
      const { canvas } = scene;
      if (still && (!slot.over || now - slot.movedAt > 80)) {
        canvas.remove();
        if (!slot.over) release(slot);
        return false;
      }
      if (!slot.ready) return slot.over;

      const { width, height } = slot;
      const style = getComputedStyle(img);
      const look: Partial<CSSStyleDeclaration> = {
        position: "absolute",
        inset: "auto",
        left: `${img.offsetLeft}px`,
        top: `${img.offsetTop}px`,
        width: `${width}px`,
        height: `${height}px`,
        maxWidth: "none",
        maxHeight: "none",
        margin: "0",
        pointerEvents: "none",
        zIndex: style.zIndex,
        opacity: style.opacity,
        filter: style.filter,
        borderRadius: style.borderRadius,
        // the picture's own place and zoom (hover zoom, the scroll's MediaZoom)
        transformOrigin: style.transformOrigin,
        scale: style.scale,
        rotate: style.rotate,
        translate: style.translate,
        transform: style.transform,
        transition: "none",
        animation: "none",
      };
      Object.assign(canvas.style, look);
      if (canvas.previousSibling !== img) img.after(canvas);
      scene.draw({ width, height, ...pixelGrid(width, height), pointer: slot.trail, pull });
      return true;
    };

    const run = (now: number) => {
      const ms = lastTime ? Math.min(50, now - lastTime) : 1000 / 60;
      lastTime = now;
      let moving = false;
      for (const slot of slots) if (step(slot, now, ms)) moving = true;
      frame = moving ? requestAnimationFrame(run) : 0;
      if (!moving) lastTime = 0;
    };
    const wake = () => {
      if (!frame && !stopped) frame = requestAnimationFrame(run);
    };

    const onMove = (event: PointerEvent) => {
      if (event.pointerType !== "mouse" || !(event.target instanceof Element)) return;
      const client = { x: event.clientX, y: event.clientY };
      if (current?.img && event.target === lastTarget && current.img.isConnected) {
        const at = inPicture(current.img, client);
        if (at.inside) {
          current.ahead = inPicture(current.img, current.client);
          current.client = client;
          current.movedAt = performance.now();
          wake();
          return;
        }
      }
      lastTarget = event.target;
      const img = pictureAt(event.target, client.x, client.y);
      if (img && img === current?.img) {
        current.client = client;
        current.movedAt = performance.now();
        wake();
        return;
      }
      if (current) leave();
      if (img) enter(img, client);
    };

    // The first canvas is made while nothing else runs, so the first picture under the mouse does not wait for it.
    const quiet = typeof requestIdleCallback === "function" ? requestIdleCallback(() => slots.length || addSlot(), { timeout: 4000 }) : 0;

    window.addEventListener("pointermove", onMove, { passive: true });
    document.documentElement.addEventListener("pointerleave", leave);
    return () => {
      stopped = true;
      cancelAnimationFrame(frame);
      if (quiet) cancelIdleCallback(quiet);
      window.removeEventListener("pointermove", onMove);
      document.documentElement.removeEventListener("pointerleave", leave);
      slots.forEach((slot) => slot.scene.dispose());
    };
  }, []);

  return null;
}
