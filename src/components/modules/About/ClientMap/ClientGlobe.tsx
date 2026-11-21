"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { CLIENT_COUNTRIES, STUDIO } from "@/content/about/clientCountries";
import { GLOBE_DOTS } from "@/content/about/globeDots";
import { arcPoint, nearestLon, parseDots, project, type Vec } from "@/lib/globe";

// How far a turn to the called country eases each frame, how far the lines rise off the surface, and the
// latitude the globe is seen from.
const EASE = 0.06;
const LIFT = 0.16;
const TILT = 18;
// How far past the globe's edge a line may still be drawn, as a share of the radius.
const RIM = 1.06;
// One call (ms): the globe turns to the country, the call runs along the line from the studio, then the
// country answers (its name and flag show, its point rings) and stays a moment before the next call.
const TURN_MS = 1100;
const RUN_MS = 1300;
const HOLD_MS = 2000;
const CALL_MS = TURN_MS + RUN_MS + HOLD_MS;
// After the visitor lets go of the globe, how long before the calls carry on (ms).
const RESUME_MS = 1500;
// Dragging: degrees turned per radius of pointer travel, and how much of a flick's spin is kept each frame.
const DRAG_DEG = 90;
const FRICTION = 0.94;
const GLOW = "95, 217, 158";

// The globe on the About page (asked by the client, after the one in Hostinger's panel): a dotted earth with
// the studio pinned on it, calling the client countries one at a time. For each call it turns to the country,
// a light runs along the line from the studio, and the country answers: its name and flag show and its point
// rings. While the pointer rests on the globe it holds still; pressing and dragging turns it all the way round,
// any direction, and a flick lets it spin on (asked by the client: the mouse alone never moves it). It only runs on screen; with reduced motion it stands still with
// every country named. Land dots and lines are drawn on a canvas; the labels are HTML, so they stay sharp.
export function ClientGlobe() {
  const stage = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const box = stage.current;
    const cv = canvas.current;
    const ctx = cv?.getContext("2d");
    if (!box || !cv || !ctx) return;
    const pins = [...box.querySelectorAll<HTMLElement>("[data-pin]")];
    const dots = parseDots(GLOBE_DOTS);
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!reduce) box.classList.add("tour");

    const view = { lon: STUDIO.lon - 40, lat: TILT };
    let call = -1;
    let callStart = 0;
    let held = false;
    let resumeAt = 0;
    let drag: { x: number; y: number; t: number } | null = null;
    // the spin a flick leaves behind (degrees per ms)
    const spin = { lon: 0, lat: 0 };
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
    const inView = (v: Vec) => v.z > 0 && v.x * v.x + v.y * v.y <= RIM * RIM;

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
      // the lines from the studio: the one being called bright, the rest faint
      const active = CLIENT_COUNTRIES[call];
      const elapsed = now - callStart;
      CLIENT_COUNTRIES.forEach((c) => {
        const on = reduce || c === active;
        ctx.strokeStyle = `rgba(${GLOW}, ${on ? 0.75 : 0.16})`;
        ctx.lineWidth = on ? 1.6 : 1;
        ctx.beginPath();
        let open = false;
        for (let k = 0; k <= 48; k++) {
          const v = arcPoint(STUDIO, c, k / 48, view, LIFT);
          if (!inView(v)) {
            open = false;
            continue;
          }
          const s = toScreen(v);
          if (open) ctx.lineTo(s.x, s.y);
          else ctx.moveTo(s.x, s.y);
          open = true;
        }
        ctx.stroke();
      });
      // the call itself: a light running from the studio to the country
      if (active) {
        const t = (elapsed - TURN_MS) / RUN_MS;
        if (t >= 0 && t <= 1) {
          const v = arcPoint(STUDIO, active, t, view, LIFT);
          if (inView(v)) {
            const s = toScreen(v);
            ctx.fillStyle = "#fff";
            ctx.shadowColor = `rgba(${GLOW}, 1)`;
            ctx.shadowBlur = 14;
            ctx.beginPath();
            ctx.arc(s.x, s.y, 3, 0, Math.PI * 2);
            ctx.fill();
            ctx.shadowBlur = 0;
          }
        }
      }
      // the labels follow their points; the ones round the back fade away; the country answers once the call
      // reaches it
      const answered = active && elapsed >= TURN_MS + RUN_MS ? active.code : null;
      for (const pin of pins) {
        const v = project({ lat: Number(pin.dataset.lat), lon: Number(pin.dataset.lon) }, view);
        const s = toScreen(v);
        pin.style.transform = `translate(${s.x.toFixed(1)}px, ${s.y.toFixed(1)}px)`;
        pin.style.opacity = v.z > 0.12 ? "1" : v.z > 0 ? String(v.z / 0.12) : "0";
        pin.classList.toggle("on", answered === pin.dataset.pin);
      }
    };

    const nextCall = (now: number) => {
      call = (call + 1) % CLIENT_COUNTRIES.length;
      callStart = now;
    };

    const tick = (now: number) => {
      const dt = last ? Math.min(64, now - last) : 16;
      last = now;
      if (!drag && Math.abs(spin.lon) + Math.abs(spin.lat) > 0.002) {
        view.lon += spin.lon * dt;
        view.lat += spin.lat * dt;
        spin.lon *= FRICTION;
        spin.lat *= FRICTION;
        resumeAt = now + RESUME_MS;
      }
      const paused = held || drag || now < resumeAt;
      if (paused) {
        // hold the call where it is
        callStart += dt;
      } else {
        if (call < 0 || now - callStart > CALL_MS) nextCall(now);
        const c = CLIENT_COUNTRIES[call];
        if (c) {
          view.lon += (nearestLon(view.lon, c.lon) - view.lon) * EASE;
          // the short way back, however far over the poles the visitor turned it
          view.lat += (nearestLon(view.lat, Math.max(-30, Math.min(40, c.lat))) - view.lat) * EASE;
        }
      }
      draw(now);
      frame = visible ? requestAnimationFrame(tick) : 0;
    };
    const start = () => {
      if (reduce) return draw(0);
      if (!frame) {
        last = 0;
        frame = requestAnimationFrame(tick);
      }
    };

    // the pointer resting on the globe holds it still; only pressing and dragging turns it, a full turn either
    // way (over the poles the picture is upside down, so left and right swap to keep the grip)
    const enter = () => {
      held = true;
    };
    const leave = () => {
      held = false;
      resumeAt = performance.now() + RESUME_MS;
    };
    const down = (event: PointerEvent) => {
      drag = { x: event.clientX, y: event.clientY, t: event.timeStamp };
      spin.lon = 0;
      spin.lat = 0;
      cv.setPointerCapture(event.pointerId);
    };
    const move = (event: PointerEvent) => {
      if (!drag) return;
      const flip = Math.cos((view.lat * Math.PI) / 180) < 0 ? -1 : 1;
      const dLon = -flip * ((event.clientX - drag.x) / size.r) * DRAG_DEG;
      const dLat = ((event.clientY - drag.y) / size.r) * DRAG_DEG;
      const dt = event.timeStamp - drag.t;
      if (dt > 0) {
        spin.lon = dLon / dt;
        spin.lat = dLat / dt;
      }
      drag = { x: event.clientX, y: event.clientY, t: event.timeStamp };
      view.lon += dLon;
      view.lat += dLat;
      if (reduce) draw(0);
    };
    const up = (event: PointerEvent) => {
      // a drag that stopped before letting go leaves no spin; with reduced motion nothing spins on
      if (reduce || (drag && event.timeStamp - drag.t > 80)) {
        spin.lon = 0;
        spin.lat = 0;
      }
      drag = null;
      resumeAt = performance.now() + RESUME_MS;
    };
    box.addEventListener("pointerenter", enter);
    box.addEventListener("pointerleave", leave);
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
      box.removeEventListener("pointerenter", enter);
      box.removeEventListener("pointerleave", leave);
      cv.removeEventListener("pointerdown", down);
      cv.removeEventListener("pointermove", move);
      cv.removeEventListener("pointerup", up);
      cv.removeEventListener("pointercancel", up);
      box.classList.remove("tour");
    };
  }, []);

  return (
    <div
      className="xa-gb"
      ref={stage}
      role="img"
      aria-label="A globe with lines from the Naxified studio in Bangladesh to client countries: the United States, Canada, the United Kingdom, Ireland, the United Arab Emirates and Australia."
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
