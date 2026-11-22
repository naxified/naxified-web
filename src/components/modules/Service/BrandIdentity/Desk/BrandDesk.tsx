import type { CSSProperties } from "react";
import Image from "next/image";
import svcKdBag from "@/assets/services/pages/kd-bag.webp";
import svcKdCards from "@/assets/services/pages/kd-cards.webp";
import svcKdCup from "@/assets/services/pages/kd-cup.webp";
import { BRAND_PARTS, KORDAL_PALETTE } from "@/content/services/brandParts";
import { DeskStory } from "./DeskStory";
import { KORDAL_ARCH, KORDAL_BEAN, KORDAL_ROASTERS, KORDAL_WORD, KORDAL_WORD_BEAN } from "./kordal";

// When something on the pad is drawn: during step `step` (0 to 7), from `from` to `to` of that step. DeskStory
// writes how far it has come as --u; anything marked data-pen has the pen's tip follow it while it is drawn.
const k = (step: number, from: number, to: number) => `${step}:${from}:${to}`;

// The mark's own units on the pad: the canvas lockup puts the arch at translate(129.15 -191.16) scale(0.78).
const MARK = "translate(129.15 -191.16) scale(0.78)";

// Brand Identity, "Everything Your Brand Needs To Work" (asked by the client in place of the artboard's eight cards):
// a designer's desk that plays on its own while it is on screen. A pen works on a sketch pad from scratch, one part
// of the identity at a time (the positioning sentence, the measured construction of the mark, its colours, the type,
// the voice, the pattern, the clear space), and at the end the finished Kordal logo lifts off the page with its first
// printed pieces around it; then it starts again. The parts are listed beside the desk, the one being drawn marked.
// The drawing itself is decoration; the list carries the words. Without JavaScript, or with reduced motion, the pad
// shows the finished sheet.
export function BrandDesk() {
  return (
    <DeskStory>
      <div className="n-w dk-grid">
        <ol className="dk-steps">
          {BRAND_PARTS.map((part, index) => (
            <li key={part.title}>
              <span className="dk-n">{String(index + 1).padStart(2, "0")}</span>
              <h3>{part.title}</h3>
              <p>{part.text}</p>
              <i className="dk-bar" aria-hidden="true" />
            </li>
          ))}
        </ol>

        <div className="dk-mat" aria-hidden="true">
          <span className="dk-ruler" />

          <div className="dk-pad">
            <span className="dk-rings" />

            <svg className="dk-svg" viewBox="0 0 760 540">
              <defs>
                <linearGradient id="dk-shine" x1="0" x2="1">
                  <stop className="dk-stop" offset="0" stopOpacity="0" />
                  <stop className="dk-stop" offset="0.5" stopOpacity="0.38" />
                  <stop className="dk-stop" offset="1" stopOpacity="0" />
                </linearGradient>
                {/* step 4: the wordmark is written left to right */}
                <clipPath id="dk-word-clip">
                  <rect className="dk-wipe" data-k={k(3, 0.25, 0.85)} x="0" y="-90" width="345" height="135" />
                </clipPath>
                <clipPath id="dk-tile-clip">
                  <rect x="186" y="128" width="388" height="274" rx="22" />
                </clipPath>
              </defs>

              <g className="dk-art">
                {/* step 3: the brand colour comes in as a tile under the drawing */}
                <ellipse className="dk-halo" cx="380" cy="270" rx="250" ry="170" />
                <rect className="dk-tile" data-k={k(2, 0, 0.35)} x="186" y="128" width="388" height="274" rx="22" />
                <g clipPath="url(#dk-tile-clip)">
                  <rect className="dk-shine" x="186" y="100" width="160" height="330" fill="url(#dk-shine)" />
                </g>

                <g transform="translate(211 345)">
                  {/* step 2: the mark, constructed and measured */}
                  <g className="cn dk-guide" data-k={k(1, 0.2, 0.35)}>
                    <line x1="129.15" y1="-208" x2="129.15" y2="-84" />
                    <line x1="207.15" y1="-208" x2="207.15" y2="-84" />
                    <line x1="112" y1="-96" x2="224" y2="-96" />
                    <line className="dash" x1="168.15" y1="-212" x2="168.15" y2="-84" />
                    <line className="dash" x1="112" y1="-152.16" x2="224" y2="-152.16" />
                  </g>
                  <circle className="cn dk-ink" data-k={k(1, 0, 0.25)} data-pen="" pathLength={1} cx="168.15" cy="-152.16" r="39" />
                  <g className="cn dk-dim" data-k={k(1, 0.8, 1)}>
                    <line x1="168.15" y1="-152.16" x2="198.03" y2="-177.23" />
                    <circle cx="168.15" cy="-152.16" r="1.6" />
                    <text x="201" y="-186">
                      R 50
                    </text>
                    <path d="M129.15 -88 v8 M207.15 -88 v8 M129.15 -84 H207.15" />
                    <text x="168.15" y="-72" textAnchor="middle">
                      100
                    </text>
                    <path d="M215 -191.16 h8 M215 -96 h8 M219 -191.16 V-96" />
                    <text x="228" y="-140">
                      122
                    </text>
                  </g>
                  <g transform={MARK}>
                    <path className="dk-fill cream" data-k={k(2, 0.3, 0.6)} d={KORDAL_ARCH} />
                    <path className="dk-fill roast" data-k={k(2, 0.5, 0.8)} fillRule="evenodd" d={KORDAL_BEAN} />
                    <path className="cn dk-ink" data-k={k(1, 0.3, 0.65)} data-pen="" pathLength={1} d={KORDAL_ARCH} />
                    <path className="cn dk-ink" data-k={k(1, 0.65, 0.85)} data-pen="" pathLength={1} d={KORDAL_BEAN} />
                  </g>

                  {/* step 4: the type, set on its guides */}
                  <g className="cn dk-guide dk-type" data-k={k(3, 0, 0.25)}>
                    <line x1="-150" y1="-74.3" x2="352" y2="-74.3" />
                    <line x1="-150" y1="-48.3" x2="352" y2="-48.3" />
                    <line x1="-150" y1="0" x2="352" y2="0" />
                    <text x="-150" y="-78.3">
                      Cap height
                    </text>
                    <text x="-150" y="-52.3">
                      x-height
                    </text>
                    <text x="-150" y="-4">
                      Baseline
                    </text>
                  </g>
                  <path className="dk-track" data-k={k(3, 0.25, 0.85)} data-pen="" pathLength={1} d="M5 6 H334" />
                  <g className="dk-word" clipPath="url(#dk-word-clip)">
                    <path d={KORDAL_WORD} />
                    <path fillRule="evenodd" d={KORDAL_WORD_BEAN} />
                    <path transform="translate(87.07 31)" d={KORDAL_ROASTERS} />
                  </g>

                  {/* step 7: the clear space every use keeps */}
                  <rect className="cn dk-ink dk-clear" data-k={k(6, 0, 0.6)} data-pen="" pathLength={1} x="-15" y="-211" width="368.5" height="262" rx="4" />
                  <g className="cn dk-dim dk-x" data-k={k(6, 0.5, 0.8)}>
                    {[
                      [168.15, -201],
                      [-5, -80],
                      [343.5, -80],
                      [168.15, 41],
                    ].map(([x, y]) => (
                      <g key={`${x}${y}`} transform={`translate(${x} ${y})`}>
                        <rect x="-8" y="-8" width="16" height="16" rx="3" />
                        <text y="4" textAnchor="middle">
                          x
                        </text>
                      </g>
                    ))}
                    <text x="168.15" y="72" textAnchor="middle">
                      Clear space = x on every side
                    </text>
                  </g>
                </g>
              </g>
            </svg>

            {/* step 1: the positioning sentence, its two key ideas ringed in pencil */}
            <p className="dk-note" data-k={k(0, 0, 0.25)}>
              <small>Positioning</small>
              Kordal helps{" "}
              <span className="dk-ring">
                home brewers
                <svg viewBox="0 0 100 40" preserveAspectRatio="none">
                  <ellipse className="dk-ink" data-k={k(0, 0.25, 0.6)} data-pen="" pathLength={1} cx="50" cy="20" rx="48" ry="17" />
                </svg>
              </span>{" "}
              enjoy{" "}
              <span className="dk-ring">
                café-quality coffee
                <svg viewBox="0 0 100 40" preserveAspectRatio="none">
                  <ellipse className="dk-ink" data-k={k(0, 0.6, 0.95)} data-pen="" pathLength={1} cx="50" cy="20" rx="48" ry="17" />
                </svg>
              </span>{" "}
              at home.
            </p>

            {/* step 3: the palette, each colour with its job */}
            <ul className="dk-swatches">
              {KORDAL_PALETTE.map((color, index) => (
                <li key={color.name} data-k={k(2, 0.1 + index * 0.15, 0.35 + index * 0.15)}>
                  <i style={{ background: color.hex } as CSSProperties} />
                  <b>{color.name}</b>
                  <span>{color.job}</span>
                </li>
              ))}
            </ul>

            {/* step 4: the type pairing */}
            <p className="dk-chip dk-pair" data-k={k(3, 0.75, 1)}>
              <b>Aa</b> Serif for headings
              <br />
              <b className="sn">Aa</b> Sans for text
            </p>

            {/* step 5: the voice, on a note stuck to the pad */}
            <div className="dk-sticky" data-k={k(4, 0, 0.5)}>
              <b>Warm. Plain. Unhurried.</b>
              <span data-k={k(4, 0.4, 0.7)}>✓ Good beans, no fuss.</span>
              <span className="no" data-k={k(4, 0.6, 0.9)}>
                ✕ Artisanal excellence
              </span>
            </div>

            {/* step 6: the pattern that says Kordal without the logo */}
            <ul className="dk-pattern">
              {Array.from({ length: 9 }, (_, index) => (
                <li key={index} data-k={k(5, index * 0.07, index * 0.07 + 0.35)}>
                  <svg viewBox="0 0 100 122">
                    <path className="a" d={KORDAL_ARCH} />
                    <path className="b" fillRule="evenodd" d={KORDAL_BEAN} />
                  </svg>
                </li>
              ))}
            </ul>

            {/* step 7: the smallest size it may be used at */}
            <p className="dk-chip dk-min" data-k={k(6, 0.7, 1)}>
              <b>24 px</b> smallest use
            </p>

            {/* step 8: done */}
            <p className="dk-done">✓ Final mark, ready to launch</p>
          </div>

          {/* step 8: the first printed pieces land on the desk */}
          <figure className="dk-photo p1" data-k={k(7, 0.35, 0.7)}>
            <Image src={svcKdBag} sizes="(max-width: 1023px) 30vw, 220px" alt="" />
          </figure>
          <figure className="dk-photo p2" data-k={k(7, 0.45, 0.8)}>
            <Image src={svcKdCup} sizes="(max-width: 1023px) 30vw, 200px" alt="" />
          </figure>
          <figure className="dk-photo p3" data-k={k(7, 0.55, 0.9)}>
            <Image src={svcKdCards} sizes="(max-width: 1023px) 30vw, 220px" alt="" />
          </figure>

          {/* a fountain pen: forest-green barrel, silver clip, a glow ring, and a gold nib with its slit and breather
              hole; the nib's point is the bottom centre of the drawing */}
          <span className="dk-pen">
            <svg viewBox="0 0 32 260">
              <defs>
                <linearGradient id="dk-nib" x1="0" x2="1">
                  <stop className="n1" offset="0" />
                  <stop className="n2" offset="0.45" />
                  <stop className="n3" offset="1" />
                </linearGradient>
                <linearGradient id="dk-barrel" x1="0" x2="1">
                  <stop className="b1" offset="0" />
                  <stop className="b2" offset="0.35" />
                  <stop className="b3" offset="1" />
                </linearGradient>
              </defs>
              <path className="barrel" d="M9 20 Q9 4 16 4 Q23 4 23 20 V152 Q23 158 21.5 162 H10.5 Q9 158 9 152 Z" />
              <rect className="shine" x="11.2" y="12" width="1.8" height="136" rx="0.9" />
              <path className="clip" d="M21.5 16 H24.5 Q25.5 16 25.5 17 V92 Q25.5 96 23 96 Q21.5 96 21.5 94 Z" />
              <rect className="ring" x="9" y="140" width="14" height="7" />
              <path className="grip" d="M10.5 162 H21.5 L19.6 198 H12.4 Z" />
              <path className="nib" d="M10.6 197 Q16 192.5 21.4 197 L22.2 208 Q21.4 226 16.6 257.5 Q16 260.5 15.4 257.5 Q10.6 226 9.8 208 Z" />
              <path className="etch" d="M12.6 205 Q16 209.5 19.4 205" />
              <line className="slit" x1="16" y1="223" x2="16" y2="257" />
              <circle className="hole" cx="16" cy="220.5" r="2.1" />
            </svg>
          </span>
        </div>
      </div>
    </DeskStory>
  );
}
