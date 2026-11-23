import type { ReactNode } from "react";
import Image from "next/image";
import svcKdBag from "@/assets/services/pages/kd-bag.webp";
import svcKdCards from "@/assets/services/pages/kd-cards.webp";
import svcKdCup from "@/assets/services/pages/kd-cup.webp";
import { KORDAL_WORD, KORDAL_WORD_BEAN } from "@/components/modules/Service/BrandIdentity/Desk/kordal";
import { AutoStory } from "@/components/shared/AutoStory/AutoStory";
import { BUILD_STEPS } from "@/content/services/buildSteps";

// When something happens: during step `step` (0 to 7), from `from` to `to` of that step.
const k = (step: number, from: number, to: number) => `${step}:${from}:${to}`;

// A line of code in a tiny markup: segments split by "|", each holding at most one marker "x:" (after a space or a
// bracket, or at the start) that colours the rest of the segment: "k:" keyword, "s:" string, "c:" component, "f:"
// function, "t:" tag or attribute, "m:" comment. Text before a marker, and segments without one, are plain.
const MARK = /^([\s\S]*?(?:^|[\s(<{=[.:/]))([kscftm]):([\s\S]*)$/;

function Code({ line }: { line: string }) {
  return (
    <>
      {line.split("|").map((part, index) => {
        const m = MARK.exec(part);
        if (!m) return <span key={index}>{part}</span>;
        return (
          <span key={index}>
            {m[1]}
            <span className={`x${m[2]}`}>{m[3]}</span>
          </span>
        );
      })}
    </>
  );
}

// page.tsx, typed step by step: [step, line]
const PAGE: [number, string][] = [
  [1, 'k:import| { |c:Header| } |k:from| s:"@/components/Header"|;'],
  [1, 'k:import| { |c:Hero| } |k:from| s:"@/components/Hero"|;'],
  [1, 'k:import| { |c:ProductCard| } |k:from| s:"@/components/ProductCard"|;'],
  [1, 'k:import| { |f:getProducts| } |k:from| s:"@/sanity/client"|;'],
  [1, ""],
  [1, "k:export default async function| f:Home|() {"],
  [2, "  k:const| products = k:await| f:getProducts|();"],
  [2, "  k:return| ("],
  [2, "    <t:main|>"],
  [2, "      <c:Header| />"],
  [2, '      <c:Hero| t:title|=s:"Café-quality coffee, at home."| t:cta|=s:"Shop The Roast"| />'],
  [3, '      <t:section| t:className|=s:"grid grid-cols-3 gap-6"|>'],
  [3, "        {products.f:map|((p) => ("],
  [3, "          <c:ProductCard| t:key|={p.id} {...p} />"],
  [3, "        ))}"],
  [3, "      </t:section|>"],
  [3, "    </t:main|>"],
  [3, "  );"],
  [3, "}"],
];

// sanity/client.ts, typed in step 5
const CLIENT = [
  'k:import| { |f:sanityFetch| } |k:from| s:"./fetch"|;',
  "",
  "m:// products and prices, edited by your team in Sanity",
  "k:export const| f:getProducts| = () =>",
  "  f:sanityFetch|<c:Product|[]>({",
  '    t:query|: s:`*[_type == "product"]`|,',
  '    t:tags|: [s:"products"|],',
  "  });",
];

// the terminal, line by line: [step, from, to, line, kind]
const TERMINAL: [number, number, number, string, string][] = [
  [0, 0.05, 0.3, "pnpm create next-app kordal --ts", "in"],
  [0, 0.45, 0.55, "✓ Created kordal in 4.1s", "ok"],
  [3, 0.85, 0.95, "✓ Compiled / in 312ms", "ok"],
  [4, 0.55, 0.7, "✓ Connected to Sanity · 3 products", "ok"],
  [5, 0.2, 0.35, "✓ Checked at 390, 768 and 1440 wide", "ok"],
  [6, 0.05, 0.2, "pnpm build", "in"],
  [6, 0.3, 0.4, "✓ Compiled successfully in 8.2s", "ok"],
  [6, 0.42, 0.5, "○ /  ·  1.4 kB  ·  static", "dim"],
  [7, 0.05, 0.22, "git push origin main", "in"],
  [7, 0.35, 0.45, "▲ Deployed to kordal.com in 41s", "ok"],
];

const FILES: [number, string, string][] = [
  [0, "app", "dir"],
  [0, "layout.tsx", "f1"],
  [0, "page.tsx", "f1 pg"],
  [0, "components", "dir"],
  [2, "Header.tsx", "f1"],
  [2, "Hero.tsx", "f1"],
  [3, "ProductCard.tsx", "f1"],
  [4, "sanity", "dir"],
  [4, "client.ts", "f1 cl"],
];

const CARDS = [
  { name: "House Espresso", price: "$18", photo: svcKdBag },
  { name: "Takeaway Cup", price: "$6", photo: svcKdCup },
  { name: "Gift Cards", price: "$25", photo: svcKdCards },
];

const SCORES = ["Performance", "Accessibility", "Best Practices", "SEO"];

// the status bar's message for each step
const STATUS = [
  "Creating kordal…",
  "Writing page.tsx",
  "Writing the hero",
  "Mapping products",
  "Fetching from Sanity",
  "Testing 390 · 768 · 1440",
  "Building · Lighthouse 100",
  "Live on kordal.com",
];

// when the browser refreshes with what was just written: [step, from, to]
const REFRESH: [number, number, number][] = [
  [1, 0.62, 0.8],
  [2, 0.66, 0.84],
  [3, 0.52, 0.7],
  [4, 0.64, 0.82],
  [5, 0.02, 0.2],
  [6, 0.44, 0.62],
  [7, 0.36, 0.54],
];

// The code lines of one file, each typed over its share of its step, with line numbers.
function Lines({ lines }: { lines: [number, string][] }) {
  const counts = new Map<number, number>();
  for (const [step] of lines) counts.set(step, (counts.get(step) ?? 0) + 1);
  const seen = new Map<number, number>();
  return (
    <ol className="cb-lines">
      {lines.map(([step, line], index) => {
        const n = counts.get(step) ?? 1;
        const i = seen.get(step) ?? 0;
        seen.set(step, i + 1);
        const share = 0.8 / n;
        const from = +(0.08 + i * share).toFixed(3);
        const to = +(from + share).toFixed(3);
        return (
          <li key={index} data-k={k(step, from, to)} data-on={k(step, from, to)}>
            <code>
              <Code line={line} />
            </code>
          </li>
        );
      })}
    </ol>
  );
}

function Wordmark() {
  return (
    <svg className="cb-wm" viewBox="-4 -78 344 82" aria-hidden="true">
      <path d={KORDAL_WORD} />
      <path fillRule="evenodd" d={KORDAL_WORD_BEAN} />
    </svg>
  );
}

function In({ at, className = "", children }: { at: string; className?: string; children?: ReactNode }) {
  return (
    <div className={`cb-in ${className}`} data-k={at}>
      {children}
    </div>
  );
}

// Website Development, "Watch A Site Get Built" (asked by the client, beside Brand Identity's design desk and Website
// Design's Figma board): a code editor that builds the Kordal homepage on its own while it is on screen. The code types
// itself into page.tsx, the terminal runs the commands, and the browser beside it shows the site growing: the frame,
// the hero, the products, the CMS behind them, a phone-width check, a Lighthouse score and finally the launch on
// kordal.com. Then it starts again. A caption says what each step is; the editor itself is decoration. Without
// JavaScript, or with reduced motion, it shows the finished build.
export function CodeBuild() {
  return (
    <AutoStory className="cb-run" steps={BUILD_STEPS.length} stepMs={2900} watch=".cb-win">
      <div className="cb-win" aria-hidden="true">
        <div className="cb-bar">
          <span className="dots">
            <i />
            <i />
            <i />
          </span>
          <span className="ttl">kordal — Visual Studio Code</span>
        </div>

        <div className="cb-tree">
          <span className="hd">Explorer</span>
          <ul>
            {FILES.map(([step, name, kind]) => (
              <li key={name} className={kind} data-k={k(step, 0.2, 0.35)}>
                {name}
              </li>
            ))}
          </ul>
        </div>

        <div className="cb-ed">
          <div className="cb-tabs">
            <span className="tab pg">page.tsx</span>
            <span className="tab cl" data-k={k(4, 0.05, 0.15)}>
              client.ts
            </span>
          </div>
          <div className="cb-code pa">
            <Lines lines={PAGE} />
          </div>
          <div className="cb-code pb">
            <Lines lines={CLIENT.map((line) => [4, line])} />
          </div>
          <div className="cb-term">
            <span className="hd">Terminal</span>
            <ol>
              {TERMINAL.map(([step, from, to, line, kind]) => (
                <li key={line} className={kind} data-k={k(step, from, to)} data-on={kind === "in" ? k(step, from, to) : undefined}>
                  <code>{line}</code>
                </li>
              ))}
            </ol>
          </div>
        </div>

        {/* each save refreshes the browser: a light crosses from the code into the page */}
        {REFRESH.map(([step, from, to]) => (
          <span key={step} className="cb-hmr" data-on={k(step, from, to)}>
            <i />
            <b>⚡ Fast Refresh</b>
          </span>
        ))}

        <div className="cb-status">
          <span className="br">⎇ main</span>
          <span className="pb">✓ 0 problems</span>
          <ol className="st" data-steps="">
            {STATUS.map((line) => (
              <li key={line}>{line}</li>
            ))}
          </ol>
          <span className="ln">TypeScript · Prettier</span>
        </div>

        <div className="cb-br">
          <div className="cb-url">
            <span className="dots">
              <i />
              <i />
              <i />
            </span>
            <span className="bar">
              <span className="dev">localhost:3000</span>
              <span className="live">
                <svg viewBox="0 0 24 24">
                  <rect x="5" y="11" width="14" height="9" rx="2" />
                  <path d="M8 11V8a4 4 0 0 1 8 0v3" />
                </svg>
                kordal.com
              </span>
            </span>
          </div>
          <div className="cb-view">
            <div className="cb-site">
              <In at={k(1, 0.7, 0.95)} className="nav">
                <Wordmark />
                <span className="links">
                  <span>Shop</span>
                  <span>Subscribe</span>
                  <span>About</span>
                </span>
                <span className="cart">Cart (2)</span>
              </In>
              <div className="hero">
                <div className="copy">
                  <In at={k(2, 0.7, 0.85)} className="h">
                    Café-quality coffee, at home.
                  </In>
                  <In at={k(2, 0.78, 0.9)} className="p">
                    Small-batch beans, roasted every Tuesday and at your door by Friday.
                  </In>
                  <In at={k(2, 0.85, 0.97)} className="btn">
                    Shop The Roast
                  </In>
                </div>
                <In at={k(2, 0.75, 0.95)} className="ph">
                  <Image src={svcKdBag} alt="" fill sizes="(max-width: 1023px) 20vw, 220px" />
                </In>
              </div>
              <In at={k(3, 0.55, 0.7)} className="st">
                Roasted This Week
              </In>
              <div className="cards">
                {CARDS.map((card, index) => (
                  <In key={card.name} at={k(3, 0.6 + index * 0.1, 0.78 + index * 0.1)} className="card">
                    <span className="ph">
                      <Image src={card.photo} alt="" fill sizes="(max-width: 1023px) 12vw, 160px" />
                    </span>
                    <b>{card.name}</b>
                    <span className="pr">
                      {card.price}
                      <i className="cms" data-k={k(4, 0.7 + index * 0.08, 0.82 + index * 0.08)}>
                        Sanity
                      </i>
                    </span>
                  </In>
                ))}
              </div>
            </div>

            <In at={k(6, 0.5, 0.65)} className="cb-lh">
              {SCORES.map((score, index) => (
                <span key={score} className="ring">
                  <svg viewBox="0 0 40 40">
                    <circle className="bg" cx="20" cy="20" r="16" />
                    <circle className="fg" cx="20" cy="20" r="16" pathLength={1} data-k={k(6, 0.55 + index * 0.08, 0.85 + index * 0.04)} />
                  </svg>
                  <b>100</b>
                  <small>{score}</small>
                </span>
              ))}
            </In>

            <In at={k(7, 0.45, 0.6)} className="cb-toast">
              <i />
              Live on kordal.com
            </In>
          </div>
        </div>
      </div>

      <ol className="cb-cap" data-caps="">
        {BUILD_STEPS.map((step, index) => (
          <li key={step.title}>
            <span className="n">{String(index + 1).padStart(2, "0")}</span>
            <b>{step.title}</b>
            <span>{step.text}</span>
          </li>
        ))}
      </ol>
    </AutoStory>
  );
}
