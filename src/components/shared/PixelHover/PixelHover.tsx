"use client";

import { useEffect } from "react";
import { easeShare, limitPull, pixelGrid, shownPart, windowTop } from "@/lib/pixelHover";
import { createPixelScene, drawRatio, type PixelScene } from "@/lib/pixelScene";

// Left as they are: the banner's meadow and the footer's hills (the page's ground, not pictures), the header and its
// menus, the demos that play on their own, and anything marked data-no-pixel.
const SKIP = "header, footer, .g-hero .bg, .fg-win, .cb-view, .dk-pin, .gd-st, .sj-live, [data-no-pixel]";
// Smaller pictures are logos, faces and icons.
const MIN_WIDTH = 140;
const MIN_HEIGHT = 100;
// Of a full page screenshot only a band this tall is read and drawn, round the pointer: reading all 5,000px of one
// held the page for a tenth of a second.
const MAX_BAND = 1000;

const IMG_ACCEPT = "image/jxl,image/avif,image/webp,image/apng,image/svg+xml,image/*,*/*;q=0.8";

// How it moves, from noman.design: the squares are pulled by two fifths of the gap between the pointer and a point
// that trails it slowly, a touch slower still on the way in, and let go quickly when the pointer leaves.
const PULL = 0.4;
const FOLLOW = 0.035;
const FADE_IN = 0.25;
const LET_GO = 0.12;

type Point = { x: number; y: number };
type Band = { top: number; height: number };
type Slot = {
  scene: PixelScene;
  img: HTMLImageElement | null;
  src: string; // the file it was read from
  width: number; // the picture as drawn when it was read
  height: number;
  band: Band | null; // the part of it on the graphics card
  loading: boolean;
  client: Point; // the pointer on screen
  trail: Point; // the slow point, in the picture's own px
  ahead: Point; // where the pointer was one move ago
  movedAt: number;
  strength: number;
  over: boolean;
  usedAt: number;
};

// The whole picture, unpacked. A long screenshot comes from its file, which the browser unpacks off the main thread:
// reading the <img> itself held the page for 60ms. The file is in the browser's cache already; the Accept line is
// Chrome's own for an <img>, because the image route's answers are kept per Accept (another browser asks for the
// file once more). A picture of a usual size takes 3ms straight from the <img>.
async function unpack(img: HTMLImageElement, src: string): Promise<ImageBitmap> {
  if (img.offsetHeight > MAX_BAND) {
    try {
      const file = await fetch(src, { cache: "force-cache", headers: { Accept: IMG_ACCEPT } });
      if (file.ok) return await createImageBitmap(await file.blob());
    } catch {
      // read the <img> after all
    }
  }
  return createImageBitmap(img);
}

// Pictures break into small squares that slide along with the mouse (client request, 29 Dec, after the portrait on
// noman.design). One component serves every picture on the site: a canvas is laid over the picture under the mouse,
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
      el.offsetHeight >= MIN_HEIGHT &&
      !el.closest(SKIP);

    // The picture under the mouse, also when a caption or a shade of the same card lies over it.
    const pictureAt = (target: Element, x: number, y: number): HTMLImageElement | null => {
      if (target.closest(SKIP)) return null;
      for (const el of document.elementsFromPoint(x, y)) {
        if (!eligible(el)) continue;
        let card: Element | null = el;
        for (let up = 0; card && up < 5; up++, card = card.parentElement) if (card.contains(target)) return el;
        return null;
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
      slot.band = null;
      slot.loading = false;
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
        band: null,
        loading: false,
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

    // Reads the part of the picture round the pointer, no bigger than it is drawn, and hands it to the graphics card.
    const load = async (slot: Slot, img: HTMLImageElement, pointerY: number) => {
      const { width, height, src } = slot;
      const band = { top: windowTop(pointerY, height, Math.min(height, MAX_BAND)), height: Math.min(height, MAX_BAND) };
      const { objectFit, objectPosition } = getComputedStyle(img);
      slot.loading = true;
      try {
        const whole = await unpack(img, src);
        const part = shownPart(whole.width, whole.height, width, height, objectFit, objectPosition);
        const down = part.h / height;
        const scale = Math.min(1, (width * drawRatio()) / part.w, slot.scene.maxTexture / part.w);
        const bitmap = await createImageBitmap(whole, part.x, part.y + band.top * down, part.w, band.height * down, {
          resizeWidth: Math.max(1, Math.round(part.w * scale)),
          resizeHeight: Math.max(1, Math.round(band.height * down * scale)),
          resizeQuality: "medium",
        });
        whole.close();
        if (!stopped && slot.img === img && slot.src === src) {
          slot.scene.picture(bitmap);
          slot.band = band;
          slot.loading = false;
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
      if (!known) void load(slot, img, at.y);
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
      const { width, height, band } = slot;
      if (!band) return slot.over;
      const grid = pixelGrid(width, height);
      const above = at.y - grid.radius < band.top && band.top > 0;
      const below = at.y + grid.radius > band.top + band.height && band.top + band.height < height;
      if ((above || below) && slot.over && !slot.loading) void load(slot, img, at.y);

      const style = getComputedStyle(img);
      const look: Partial<CSSStyleDeclaration> = {
        position: "absolute",
        inset: "auto",
        left: `${img.offsetLeft}px`,
        top: `${img.offsetTop}px`,
        width: `${width}px`,
        height: `${band.height}px`,
        maxWidth: "none",
        maxHeight: "none",
        margin: "0",
        pointerEvents: "none",
        zIndex: style.zIndex,
        opacity: style.opacity,
        filter: style.filter,
        borderRadius: height > band.height ? "0" : style.borderRadius,
        // the picture's own place and zoom (hover zoom, the scroll's MediaZoom, a page scrolling in its frame)
        transformOrigin: style.transformOrigin,
        scale: style.scale,
        rotate: style.rotate,
        translate: style.translate,
        transform: `${style.transform === "none" ? "" : style.transform} translateY(${band.top}px)`,
        transition: "none",
        animation: "none",
      };
      Object.assign(canvas.style, look);
      if (canvas.previousSibling !== img) img.after(canvas);
      scene.draw({ width, height: band.height, top: band.top, ...grid, pointer: slot.trail, pull });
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
