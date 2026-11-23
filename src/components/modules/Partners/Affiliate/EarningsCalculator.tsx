"use client";

import { useState, type CSSProperties } from "react";
import { CALCULATOR, COMMISSION_RATE } from "@/content/partners/affiliate";
import { commissionEstimate, money, trackFill } from "@/lib/commission";

const { projectValue: V, clients: N } = CALCULATOR;

// The earnings calculator from the artboard: two sliders (average project value, clients referred a year) and
// what they would earn, per referral, per year and about a month. The track fills up to each thumb (--p).
export function EarningsCalculator() {
  const [value, setValue] = useState(V.start);
  const [clients, setClients] = useState(N.start);
  const estimate = commissionEstimate(value, clients, COMMISSION_RATE);

  return (
    <div className="pt-calc n-r">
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
          onChange={(event) => setValue(Number(event.target.value))}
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
          onChange={(event) => setClients(Number(event.target.value))}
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
