import type { CSSProperties } from "react";
import Image from "next/image";
import { BUSINESS_HOURS, CLIENT_COUNTRIES, OFFICE, STUDIO } from "@/content/about/clientCountries";
import { GLOBE_DOTS } from "@/content/about/globeDots";
import { angleBetween, arcPath, dotsPath, landGrid, mapSize, parseDots, toPercent, type Bounds } from "@/lib/flatMap";
import { formatOffset, zoneOffset } from "@/lib/worldClock";
import { MapLive } from "./MapLive";

// The part of the world the map shows (degrees): Alaska to the dateline, the Arctic to below New Zealand.
const BOUNDS: Bounds = { west: -168, east: 180, north: 76, south: -50 };
// The land dots' spacing, and how near a globe land point must be for a grid point to count as land (degrees).
const STEP = 2.2;
const REACH = 1.05;
// Where each country's card stands from its pin, so neighbours (Ireland and the United Kingdom) never overlap.
const CARD_SIDE: Record<string, "t" | "b" | "l" | "r"> = { us: "l", ca: "t", uk: "r", ie: "l", ae: "l", au: "b" };

const { width, height } = mapSize(BOUNDS);
const LAND = dotsPath(landGrid(parseDots(GLOBE_DOTS), BOUNDS, STEP, REACH));
// the flights leave the studio nearest first
const ORDER = [...CLIENT_COUNTRIES].sort((a, b) => angleBetween(STUDIO, a) - angleBetween(STUDIO, b)).map((c) => c.code);

const at = (p: { lat: number; lon: number }, extra: Record<string, string | number> = {}) => {
  const { x, y } = toPercent(p, BOUNDS);
  return { "--x": `${x}%`, "--y": `${y}%`, ...extra } as CSSProperties;
};

// The client countries on a live map (asked by the client, in place of the globe): a dotted world with the studio
// in Dhaka as its hub. As the map comes into view a flight leaves the studio for each country in turn, nearest
// first, and each country's pin lights with a card that carries its local time; then a light keeps running along
// every flight. The countries below light their flight and card under the pointer or keyboard focus, and the map
// shows them one after another by itself until the visitor picks one (MapLive). The map is drawn on the server;
// without JavaScript, or with reduced motion, every flight and card stands still and complete, each card with its
// zone's offset in place of a time.
export function LiveMap() {
  const built = new Date();

  return (
    <div className="ab-lm">
      <div className="ab-lm-bar">
        <span className="lv">
          <i aria-hidden="true" />
          Live
        </span>
        <span className="sm">Six countries, four continents, one studio</span>
        <span className="st">
          Studio time, Dhaka
          <b data-time={STUDIO.zone}>
            <span>{formatOffset(zoneOffset(STUDIO.zone, built))}</span>
            <i />
          </b>
        </span>
      </div>
      <div className="ab-lm-map" style={{ aspectRatio: `${width} / ${height}` }}>
        <svg viewBox={`0 0 ${width} ${height}`} aria-hidden="true" focusable="false">
          <defs>
            <filter id="ab-lm-blur" x="-50%" y="-50%" width="200%" height="200%">
              <feGaussianBlur stdDeviation="0.9" />
            </filter>
          </defs>
          <g className="land" transform={`scale(${STEP})`}>
            <path d={LAND} />
          </g>
          {CLIENT_COUNTRIES.map((c) => {
            const d = arcPath(STUDIO, c, BOUNDS);
            return (
              <g key={c.code} className="fl" data-c={c.code} style={{ "--i": ORDER.indexOf(c.code) } as CSSProperties}>
                <path className="ln" d={d} pathLength={1} />
                <path className="gl" d={d} pathLength={1} filter="url(#ab-lm-blur)" />
                <path className="rn" d={d} pathLength={1} />
              </g>
            );
          })}
        </svg>
        <span className="hub" style={at(STUDIO)} aria-hidden="true">
          <i />
          <b>
            {STUDIO.name}
            <small>{STUDIO.place}</small>
          </b>
        </span>
        <span className="ofc" style={at(OFFICE)} aria-hidden="true">
          <i />
          <b>Office, {OFFICE.place}</b>
        </span>
        {CLIENT_COUNTRIES.map((c) => (
          <span key={c.code} className={`pin ${CARD_SIDE[c.code] ?? "t"}`} data-c={c.code} style={at(c, { "--i": ORDER.indexOf(c.code) })} aria-hidden="true">
            <i />
            <b>
              <Image src={c.flag} alt="" width={18} height={18} />
              <span>{c.name}</span>
              <em data-time={c.zone}>
                <span>{formatOffset(zoneOffset(c.zone, built))}</span>
                <i />
              </em>
            </b>
          </span>
        ))}
      </div>
      <ul className="ab-lm-list" aria-label="Countries where Naxified has clients, with their local time">
        {CLIENT_COUNTRIES.map((c) => (
          <li key={c.code}>
            <button type="button" data-c={c.code} data-zone={c.zone} aria-pressed="false">
              <Image src={c.flag} alt="" />
              <b>{c.name}</b>
              <span className="rg">{c.region}</span>
              <span className="tm">
                <em data-time={c.zone}>
                  <span>{formatOffset(zoneOffset(c.zone, built))}</span>
                  <i />
                </em>{" "}
                <span className="ct">in {c.city}</span>
              </span>
              <span className="st" data-status />
            </button>
          </li>
        ))}
      </ul>
      <MapLive hours={BUSINESS_HOURS} />
    </div>
  );
}
