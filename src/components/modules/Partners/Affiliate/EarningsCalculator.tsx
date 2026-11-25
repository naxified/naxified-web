"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import { CALCULATOR, COMMISSION_RATE } from "@/content/partners/affiliate";
import { commissionEstimate, money, trackFill } from "@/lib/commission";
import { GLIDE_TIMING, glideEnd, glideProgress, glideValue } from "@/lib/partnerMotion";

const { projectValue: V, clients: N } = CALCULATOR;

// The earnings calculator from the artboard: two sliders (average project value, clients referred a year) and
// what they would earn, per referral, per year and about a month. The track fills up to each thumb (--p).
//
// The first time it comes into view, the sliders glide on their own from the start of their tracks to where the
// calculator starts, so the sums tick up live, and the yearly answer lands (data-glide "run", then "done", for the
// CSS). It only waits at the start of the tracks while it is below the screen, so nothing visible jumps back; it
// stops for good the moment the visitor moves a slider. Without JavaScript, or with reduced motion, the
// calculator simply starts where the artboard draws it.
export function EarningsCalculator() {
  const [value, setValue] = useState(V.start);
  const [clients, setClients] = useState(N.start);
  const estimate = commissionEstimate(value, clients, COMMISSION_RATE);
  const root = useRef<HTMLDivElement>(null);
  const stop = useRef<() => void>(() => {});

  useEffect(() => {
    const card = root.current;
    if (!card || window.matchMedia("(prefers-reduced-motion: reduce)").matches || !("IntersectionObserver" in window)) return;
    const box = card.getBoundingClientRect();
    if (box.top < window.innerHeight && box.bottom > 0) return;

    let frame = 0;
    let over = false;
    setValue(V.min);
    setClients(N.min);
    card.dataset.glide = "wait";
    // the sums change every frame while it glides: screen readers hear only where they land
    const out = card.querySelector(".pt-out");
    out?.setAttribute("aria-live", "off");
    const end = () => {
      over = true;
      observer.disconnect();
      cancelAnimationFrame(frame);
      card.dataset.glide = "done";
      out?.setAttribute("aria-live", "polite");
    };
    const run = () => {
      const start = performance.now();
      card.dataset.glide = "run";
      const tick = (now: number) => {
        if (over) return;
        const elapsed = now - start;
        setValue(glideValue(V.min, V.start, glideProgress(elapsed, GLIDE_TIMING.valueAt, GLIDE_TIMING.valueFor), V.step));
        setClients(glideValue(N.min, N.start, glideProgress(elapsed, GLIDE_TIMING.clientsAt, GLIDE_TIMING.clientsFor), N.step));
        if (elapsed >= glideEnd()) end();
        else frame = requestAnimationFrame(tick);
      };
      frame = requestAnimationFrame(tick);
    };
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting) return;
        observer.disconnect();
        run();
      },
      { rootMargin: "0px 0px -20% 0px", threshold: 0.4 },
    );
    observer.observe(card);
    stop.current = () => {
      if (!over) end();
    };
    return () => {
      over = true;
      observer.disconnect();
      cancelAnimationFrame(frame);
      delete card.dataset.glide;
      out?.setAttribute("aria-live", "polite");
      setValue(V.start);
      setClients(N.start);
    };
  }, []);

  return (
    <div className="pt-calc n-r" ref={root}>
      <div className="pt-ct">
        <span className="n-k">Earnings Calculator</span>
        <span className="pt-ex">Estimate</span>
      </div>
      <h3>
        See What Your
        <br />
        Referrals Could Earn.
      </h3>
      <div className="pt-rg">
        <div className="pt-rl">
          <label htmlFor="pt-v">Average Project Value</label>
          <b>{money(value)}</b>
        </div>
        <input
          id="pt-v"
          type="range"
          min={V.min}
          max={V.max}
          step={V.step}
          value={value}
          aria-valuetext={money(value)}
          onChange={(event) => {
            stop.current();
            setValue(Number(event.target.value));
          }}
          style={{ "--p": trackFill(value, V.min, V.max) } as CSSProperties}
        />
        <div className="pt-rs" aria-hidden="true">
          <span>{money(V.min)}</span>
          <span>{money(V.max)}</span>
        </div>
      </div>
      <div className="pt-rg">
        <div className="pt-rl">
          <label htmlFor="pt-n">Clients You Refer A Year</label>
          <b>{clients}</b>
        </div>
        <input
          id="pt-n"
          type="range"
          min={N.min}
          max={N.max}
          step={N.step}
          value={clients}
          onChange={(event) => {
            stop.current();
            setClients(Number(event.target.value));
          }}
          style={{ "--p": trackFill(clients, N.min, N.max) } as CSSProperties}
        />
        <div className="pt-rs" aria-hidden="true">
          <span>{N.min}</span>
          <span>{N.max}</span>
        </div>
      </div>
      <div className="pt-out" aria-live="polite">
        <div>
          <small>Per Referral</small>
          <b>{money(estimate.perReferral)}</b>
        </div>
        <div className="big">
          <span className="pt-coin" aria-hidden="true">
            $
          </span>
          <small>Per Year</small>
          <b>{money(estimate.perYear)}</b>
          <span className="mo">About {money(estimate.perMonth)} a month</span>
        </div>
      </div>
      <p className="pt-note">
        <svg aria-hidden="true">
          <use href="#i-shield-check" />
        </svg>
        An estimate only. Commission is 20% of what your client pays for their first project, before tax and third-party costs.
      </p>
    </div>
  );
}
