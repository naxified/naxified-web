"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { CLIENT_COUNTRIES, STUDIO } from "@/content/about/clientCountries";
import { GLOBE_DOTS } from "@/content/about/globeDots";
import { arcPoint, nearestLon, parseDots, project, type LatLon, type Vec } from "@/lib/globe";

// How fast the globe turns on its own (degrees a second), how far a turn to a country eases each frame, how far
// the lines rise off the surface, and the latitude the globe is seen from.
const SPIN = 7;
const EASE = 0.07;
const LIFT = 0.16;
const TILT = 18;
// How far past the globe's edge a line may still be drawn, as a share of the radius.
const RIM = 1.06;
// One trip of the light along a line (ms), and the gap between the lines' trips.
const RUN_MS = 2600;
const RUN_GAP = 430;
const GLOW = "95, 217, 158";

// The globe on the About page (asked by the client, after the one in Hostinger's panel): a dotted earth that
// turns slowly, with the client countries and the studio pinned on it as labels and lines flying from the
// studio to each. Pointing at a country, in the list or on the globe, turns it to the front and lights its
// label and line; dragging spins it. It only animates while on screen, and stands still with reduced motion.
// Land dots are drawn on a canvas; the labels are HTML, so they stay sharp and readable.
export function ClientGlobe() {
  const stage = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const box = stage.current;
    const cv = canvas.current;
    const ctx = cv?.getContext("2d");
    if (!box || !cv || !ctx) return;
    const section = box.closest("section");
    const pins = [...box.querySelectorAll<HTMLElement>("[data-pin]")];
    const dots = parseDots(GLOBE_DOTS);
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const view = { lon: STUDIO.lon - 40, lat: TILT };
    let focus: string | null = null;
    let target: LatLon | null = null;
    let drag: { x: number; lon: number } | null = null;
    let visible = false;
    let frame = 0;
    let last = 0;
    let size = { w: 0, h: 0, r: 0, dpr: 1 };

    const resize = () => {
      const dpr = Math.min(2, window.devicePixelRatio || 1);
      const w = box.clientWidth;
      const h = box.clientHeight;
      size = { w, h, r: Math.min(w, h) / 2 - 24, dpr };
      cv.width = Math.round(w * dpr);
      cv.height = Math.round(h * dpr);
    };
    const toScreen = (v: Vec) => ({ x: size.w / 2 + v.x * size.r, y: size.h / 2 - v.y * size.r });

    const draw = (now: number) => {
      const { w, h, r, dpr } = size;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, w, h);
      const cx = w / 2;
      const cy = h / 2;
      // the globe's body: a faint glow inside a thin rim
      const body = ctx.createRadialGradient(cx - r * 0.3, cy - r * 0.35, r * 0.1, cx, cy, r);
      body.addColorStop(0, `rgba(${GLOW}, 0.10)`);
      body.addColorStop(1, `rgba(${GLOW}, 0.02)`);
      ctx.fillStyle = body;
      ctx.beginPath();
      ctx.arc(cx, cy, r, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = `rgba(${GLOW}, 0.18)`;
      ctx.lineWidth = 1;
      ctx.stroke();
      // land: dots on the facing side, fading towards the rim
      const dot = Math.max(1.4, r / 150);
      for (const p of dots) {
        const v = project(p, view);
        if (v.z <= 0) continue;
        const s = toScreen(v);
        ctx.fillStyle = `rgba(${GLOW}, ${(0.3 + 0.7 * v.z).toFixed(3)})`;
        ctx.fillRect(s.x - dot / 2, s.y - dot / 2, dot, dot);
      }
      // the lines from the studio, each with a light running along it
      CLIENT_COUNTRIES.forEach((c, i) => {
        const on = focus === c.code;
        ctx.strokeStyle = on ? `rgba(${GLOW}, 0.95)` : `rgba(${GLOW}, ${focus ? 0.2 : 0.5})`;
        ctx.lineWidth = on ? 2 : 1.2;
        ctx.beginPath();
        let open = false;
        for (let k = 0; k <= 48; k++) {
          const v = arcPoint(STUDIO, c, k / 48, view, LIFT);
          // the far side, and anything flying well past the rim, is not drawn
          if (v.z <= 0 || v.x * v.x + v.y * v.y > RIM * RIM) {
            open = false;
            continue;
          }
          const s = toScreen(v);
          if (open) ctx.lineTo(s.x, s.y);
          else ctx.moveTo(s.x, s.y);
          open = true;
        }
        ctx.stroke();
        if (reduce) return;
        const t = ((now + i * RUN_GAP) % (RUN_MS + RUN_GAP * 2)) / RUN_MS;
        if (t > 1) return;
        const v = arcPoint(STUDIO, c, t, view, LIFT);
        if (v.z <= 0 || v.x * v.x + v.y * v.y > RIM * RIM) return;
        const s = toScreen(v);
        ctx.fillStyle = `rgba(${GLOW}, 1)`;
        ctx.shadowColor = `rgba(${GLOW}, 0.9)`;
        ctx.shadowBlur = 10;
        ctx.beginPath();
        ctx.arc(s.x, s.y, 2.4, 0, Math.PI * 2);
        ctx.fill();
        ctx.shadowBlur = 0;
      });
      // the labels follow their points; the ones round the back fade away
      for (const pin of pins) {
        const point = { lat: Number(pin.dataset.lat), lon: Number(pin.dataset.lon) };
        const v = project(point, view);
        const s = toScreen(v);
        pin.style.transform = `translate(${s.x.toFixed(1)}px, ${s.y.toFixed(1)}px)`;
        pin.style.opacity = v.z > 0.12 ? "1" : v.z > 0 ? String(v.z / 0.12) : "0";
        pin.classList.toggle("on", focus === pin.dataset.pin);
      }
    };

    const tick = (now: number) => {
      const dt = last ? Math.min(64, now - last) : 16;
      last = now;
      if (target) {
        view.lon += (nearestLon(view.lon, target.lon) - view.lon) * EASE;
        view.lat += (target.lat - view.lat) * EASE;
      } else if (!drag) {
        view.lon += (SPIN * dt) / 1000;
        view.lat += (TILT - view.lat) * EASE * 0.5;
      }
      draw(now);
      frame = visible ? requestAnimationFrame(tick) : 0;
    };
    const start = () => {
      if (!frame && !reduce) {
        last = 0;
        frame = requestAnimationFrame(tick);
      } else if (reduce) draw(0);
    };

    // point at a country, in the list or on the globe
    const show = (code: string | null) => {
      focus = code;
      const c = CLIENT_COUNTRIES.find((country) => country.code === code);
      target = c ? { lon: c.lon, lat: Math.max(-30, Math.min(40, c.lat)) } : null;
      if (reduce && c) {
        view.lon = c.lon;
        view.lat = target!.lat;
        draw(0);
      }
    };
    const items = [...(section?.querySelectorAll<HTMLElement>("[data-country]") ?? [])];
    const enter = (event: Event) => show((event.currentTarget as HTMLElement).dataset.country ?? (event.currentTarget as HTMLElement).dataset.pin ?? null);
    const leave = () => show(null);
    for (const el of [...items, ...pins.filter((pin) => pin.dataset.pin !== "studio")]) {
      el.addEventListener("pointerenter", enter);
      el.addEventListener("pointerleave", leave);
      el.addEventListener("focus", enter);
      el.addEventListener("blur", leave);
    }

    // drag to spin
    const down = (event: PointerEvent) => {
      drag = { x: event.clientX, lon: view.lon };
      cv.setPointerCapture(event.pointerId);
    };
    const move = (event: PointerEvent) => {
      if (!drag) return;
      view.lon = drag.lon - ((event.clientX - drag.x) / size.r) * 60;
      if (reduce) draw(0);
    };
    const up = () => {
      drag = null;
    };
    cv.addEventListener("pointerdown", down);
    cv.addEventListener("pointermove", move);
    cv.addEventListener("pointerup", up);
    cv.addEventListener("pointercancel", up);

    const seen = new IntersectionObserver(([entry]) => {
      visible = Boolean(entry?.isIntersecting);
      if (visible) start();
    });
    seen.observe(box);
    const sized = new ResizeObserver(() => {
      resize();
      draw(performance.now());
    });
    sized.observe(box);
    resize();
    draw(0);

    return () => {
      seen.disconnect();
      sized.disconnect();
      cancelAnimationFrame(frame);
      for (const el of [...items, ...pins]) {
        el.removeEventListener("pointerenter", enter);
        el.removeEventListener("pointerleave", leave);
        el.removeEventListener("focus", enter);
        el.removeEventListener("blur", leave);
      }
      cv.removeEventListener("pointerdown", down);
      cv.removeEventListener("pointermove", move);
      cv.removeEventListener("pointerup", up);
      cv.removeEventListener("pointercancel", up);
    };
  }, []);

  return (
    <div
      className="xa-gb"
      ref={stage}
      role="img"
      aria-label="A turning globe with lines from the Naxified studio in Bangladesh to client countries: the United States, Canada, the United Kingdom, Ireland, the United Arab Emirates and Australia."
    >
      <canvas ref={canvas} aria-hidden="true" />
      {CLIENT_COUNTRIES.map((c) => (
        <span key={c.code} className={c.side ? `xa-gp ${c.side}` : "xa-gp"} data-pin={c.code} data-lat={c.lat} data-lon={c.lon} aria-hidden="true">
          <i />
          <b>
            <Image src={c.flag} alt="" width={16} height={16} />
            {c.name}
          </b>
        </span>
      ))}
      <span className="xa-gp hm" data-pin="studio" data-lat={STUDIO.lat} data-lon={STUDIO.lon} aria-hidden="true">
        <i />
        <b>{STUDIO.name}</b>
      </span>
    </div>
  );
}
