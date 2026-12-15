import type { CSSProperties, ReactNode } from "react";
import Image from "next/image";
import svcKdBag from "@/assets/services/pages/kd-bag.webp";
import svcKdCards from "@/assets/services/pages/kd-cards.webp";
import svcKdCup from "@/assets/services/pages/kd-cup.webp";
import { KORDAL_WORD, KORDAL_WORD_BEAN } from "@/components/modules/Service/BrandIdentity/Desk/kordal";
import { FIGMA_STEPS } from "@/content/services/figmaSteps";
import { AutoStory } from "@/components/shared/AutoStory/AutoStory";

// When something on the board happens: during step `step` (0 to 7), from `from` to `to` of that step.
const k = (step: number, from: number, to: number) => `${step}:${from}:${to}`;

// Where the designer's cursor goes, in the window's units (1280 × 760), `at` being the step plus how far into it.
const PATH = [
  { at: 0, x: 104, y: 24 },
  { at: 0.1, x: 280, y: 112 },
  { at: 0.28, x: 800, y: 672 },
  { at: 0.36, x: 280, y: 112 },
  { at: 0.45, x: 800, y: 156 },
  { at: 0.52, x: 304, y: 208 },
  { at: 0.62, x: 504, y: 292 },
  { at: 0.66, x: 550, y: 176 },
  { at: 0.76, x: 780, y: 402 },
  { at: 0.8, x: 304, y: 456 },
  { at: 0.95, x: 776, y: 652 },
  { at: 1.1, x: 1180, y: 160 },
  { at: 1.4, x: 1180, y: 160 },
  { at: 1.62, x: 482, y: 418 },
  { at: 1.9, x: 300, y: 300 },
  { at: 2.05, x: 196, y: 24 },
  { at: 2.15, x: 304, y: 210 },
  { at: 2.65, x: 520, y: 290 },
  { at: 2.8, x: 304, y: 434 },
  { at: 2.95, x: 1150, y: 200 },
  { at: 3.12, x: 1110, y: 170 },
  { at: 3.3, x: 370, y: 380 },
  { at: 3.45, x: 1110, y: 230 },
  { at: 3.6, x: 660, y: 290 },
  { at: 3.75, x: 1110, y: 290 },
  { at: 3.9, x: 700, y: 140 },
  { at: 4.1, x: 370, y: 380 },
  { at: 4.3, x: 1150, y: 150 },
  { at: 4.5, x: 352, y: 631 },
  { at: 4.63, x: 516, y: 631 },
  { at: 4.76, x: 680, y: 631 },
  { at: 4.95, x: 760, y: 560 },
  { at: 5.12, x: 660, y: 290 },
  { at: 5.45, x: 376, y: 519 },
  { at: 5.65, x: 540, y: 519 },
  { at: 5.85, x: 704, y: 519 },
  { at: 6.05, x: 840, y: 112 },
  { at: 6.25, x: 1010, y: 472 },
  { at: 6.9, x: 930, y: 320 },
  { at: 7.08, x: 420, y: 371 },
  { at: 7.45, x: 838, y: 264 },
  { at: 7.65, x: 1140, y: 24 },
  { at: 8, x: 1140, y: 24 },
];

type BoxProps = {
  // place and size in the board's units (the window is 1280 × 760), relative to the box it sits in
  x: number;
  y: number;
  w?: number;
  h?: number;
  className?: string;
  // data-k: how far it has come in (--u); data-x: how far it has gone again (--o); data-on: on screen only meanwhile
  in?: string;
  out?: string;
  on?: string;
  children?: ReactNode;
};

// One positioned piece of the board.
function Box({ x, y, w, h, className = "", in: enter, out, on, children }: BoxProps) {
  const place = { "--x": x, "--y": y, ...(w === undefined ? {} : { "--w": w }), ...(h === undefined ? {} : { "--h": h }) } as CSSProperties;
  return (
    <span className={`fa ${className}`} style={place} data-k={enter} data-x={out} data-on={on}>
      {children}
    </span>
  );
}

const CARDS = [
  { x: 24, name: "House Espresso", price: "$18", photo: svcKdBag },
  { x: 188, name: "Takeaway Cup", price: "$6", photo: svcKdCup },
  { x: 352, name: "Gift Cards", price: "$25", photo: svcKdCards },
];

function Wordmark({ className }: { className: string }) {
  return (
    <svg className={className} viewBox="-4 -78 344 82" aria-hidden="true">
      <path d={KORDAL_WORD} />
      <path fillRule="evenodd" d={KORDAL_WORD_BEAN} />
    </svg>
  );
}

// Website Design, "Watch A Page Come Together" (asked by the client, in the spirit of Brand Identity's design desk but
// in Figma): a Figma window that designs the Kordal homepage on its own while it is on screen. The designer's cursor
// draws the wireframe, lays the grid, types the words, fills the brand colors, makes the button a component, drops in
// the photos, lays the page out again for a phone and wires up the prototype; then a client's cursor leaves a comment
// and it starts again. The Pages list carries the eight steps, and the caption under the window says what each one
// is. The board itself is decoration. Without JavaScript, or with reduced motion, it shows the finished file.
export function FigmaBoard() {
  return (
    <AutoStory className="fg-run" steps={FIGMA_STEPS.length} stepMs={2800} watch=".fg-win" path={PATH} pointer=".fg-cur">
      <div className="fg-win" aria-hidden="true">
        {/* the toolbar: tools, the file's name, who is in the file */}
        <div className="fg-bar">
          <span className="fg-logo">
            <i />
            <i />
            <i />
            <i />
            <i />
          </span>
          <span className="fg-tools">
            <span className="tl t-move">
              <svg viewBox="0 0 24 24">
                <path d="M5 3l14 8-6 1.6L10 19z" />
              </svg>
            </span>
            <span className="tl t-frame">
              <svg viewBox="0 0 24 24">
                <path d="M7 3v18M17 3v18M3 7h18M3 17h18" />
              </svg>
            </span>
            <span className="tl t-rect">
              <svg viewBox="0 0 24 24">
                <rect x="4" y="4" width="16" height="16" rx="1.5" />
              </svg>
            </span>
            <span className="tl t-text">
              <svg viewBox="0 0 24 24">
                <path d="M5 5h14M12 5v14M9 19h6" />
              </svg>
            </span>
            <span className="tl t-comp">
              <svg viewBox="0 0 24 24">
                <path d="M12 3l3.5 3.5L12 10 8.5 6.5zM12 14l3.5 3.5L12 21l-3.5-3.5zM3 12l3.5-3.5L10 12l-3.5 3.5zM14 12l3.5-3.5L21 12l-3.5 3.5z" />
              </svg>
            </span>
            <span className="tl t-proto">
              <svg viewBox="0 0 24 24">
                <path d="M5 12h11M12 7l5 5-5 5" />
              </svg>
            </span>
          </span>
          <span className="fg-file">
            Kordal <em>/</em> Website — Home
          </span>
          <span className="fg-who">
            <span className="av a1">N</span>
            <span className="av a2">C</span>
            <span className="fg-play">
              <svg viewBox="0 0 24 24">
                <path d="M8 5l11 7-11 7z" />
              </svg>
            </span>
            <span className="fg-share">Share</span>
          </span>
        </div>

        {/* left: the file's pages (the eight steps) and the layers as they are made */}
        <div className="fg-left">
          <span className="fg-h">Pages</span>
          <ol className="fg-pages" data-steps="">
            {FIGMA_STEPS.map((step, index) => (
              <li key={step.page}>
                <i>{String(index + 1).padStart(2, "0")}</i>
                {step.page}
              </li>
            ))}
          </ol>
          <span className="fg-h">Layers</span>
          <ul className="fg-layers">
            <li className="fr" data-k={k(0, 0.1, 0.28)}>
              <b>#</b>Desktop — Home
            </li>
            <li data-k={k(0, 0.36, 0.45)}>
              <b>▭</b>Nav
            </li>
            <li data-k={k(0, 0.52, 0.62)}>
              <b>▭</b>Hero
            </li>
            <li data-k={k(0, 0.8, 0.95)}>
              <b>▭</b>Cards
            </li>
            <li className="gr" data-k={k(1, 0.25, 0.45)}>
              <b>▦</b>Layout Grid
            </li>
            <li data-k={k(2, 0.15, 0.3)}>
              <b>T</b>Headline
            </li>
            <li className="cp" data-k={k(4, 0.25, 0.4)}>
              <b>◆</b>Button
            </li>
            <li data-k={k(5, 0.15, 0.3)}>
              <b>▨</b>Hero Image
            </li>
            <li className="fr" data-k={k(6, 0.05, 0.25)}>
              <b>#</b>Mobile — Home
            </li>
            <li className="pr" data-k={k(7, 0.2, 0.4)}>
              <b>↳</b>Prototype
            </li>
          </ul>
        </div>

        {/* the canvas */}
        <div className="fg-cv">
          <Box x={40} y={44} className="fg-lb" in={k(0, 0.1, 0.2)}>
            Desktop — Home
          </Box>
          <Box x={600} y={44} className="fg-lb" in={k(6, 0.05, 0.15)}>
            Mobile — Home
          </Box>

          {/* the desktop frame, drawn from its corner */}
          <Box x={40} y={64} w={520} h={560} className="fg-d" in={k(0, 0.1, 0.28)}>
            <Box x={0} y={0} w={520} h={560} className="cream" in={k(3, 0.8, 0.92)} />

            {/* wireframe: grey blocks, each gone once the real thing is in */}
            <Box x={0} y={0} w={520} h={44} className="wb lt" in={k(0, 0.36, 0.45)} out={k(3, 0.8, 0.92)} />
            <Box x={20} y={14} w={70} h={16} className="wb" in={k(0, 0.4, 0.45)} out={k(2, 0.72, 0.8)} />
            <Box x={210} y={18} w={190} h={8} className="wb" in={k(0, 0.4, 0.45)} out={k(2, 0.72, 0.8)} />
            <Box x={24} y={96} w={220} h={22} className="wb" in={k(0, 0.52, 0.56)} out={k(2, 0.15, 0.3)} />
            <Box x={24} y={124} w={200} h={22} className="wb" in={k(0, 0.54, 0.58)} out={k(2, 0.3, 0.45)} />
            <Box x={24} y={152} w={150} h={22} className="wb" in={k(0, 0.56, 0.6)} out={k(2, 0.45, 0.6)} />
            <Box x={24} y={196} w={210} h={8} className="wb" in={k(0, 0.58, 0.62)} out={k(2, 0.6, 0.72)} />
            <Box x={24} y={210} w={170} h={8} className="wb" in={k(0, 0.58, 0.62)} out={k(2, 0.6, 0.72)} />
            <Box x={24} y={242} w={130} h={34} className="wb rd" in={k(0, 0.6, 0.64)} />
            <Box x={270} y={64} w={230} h={226} className="wb rd" in={k(0, 0.66, 0.76)} />
            <Box x={24} y={318} w={150} h={12} className="wb" in={k(0, 0.78, 0.82)} out={k(2, 0.78, 0.86)} />
            {CARDS.map((card, index) => (
              <Box key={card.name} x={card.x} y={344} w={144} h={196} className="wb lt rd" in={k(0, 0.8 + index * 0.05, 0.86 + index * 0.05)}>
                <Box x={8} y={8} w={128} h={110} className="wb rd" />
                <Box x={10} y={130} w={90} h={9} className="wb" out={k(2, 0.82, 0.92)} />
                <Box x={10} y={146} w={40} h={9} className="wb" out={k(2, 0.82, 0.92)} />
                <Box x={84} y={166} w={50} h={22} className="wb rd" />
              </Box>
            ))}

            {/* the layout grid and the measurements, switched off once the color goes on */}
            <Box x={0} y={0} w={520} h={560} className="fg-grid" in={k(1, 0.25, 0.55)} out={k(3, 0, 0.25)}>
              {Array.from({ length: 12 }, (_, index) => (
                <i key={index} />
              ))}
            </Box>
            <Box x={0} y={300} w={24} h={1} className="fg-red h" in={k(1, 0.6, 0.75)} out={k(3, 0, 0.25)}>
              <em>24</em>
            </Box>
            <Box x={200} y={290} w={1} h={28} className="fg-red v" in={k(1, 0.65, 0.8)} out={k(3, 0, 0.25)}>
              <em>28</em>
            </Box>
            <Box x={496} y={150} w={24} h={1} className="fg-red h" in={k(1, 0.7, 0.85)} out={k(3, 0, 0.25)}>
              <em>24</em>
            </Box>

            {/* the words */}
            <Box x={20} y={14} w={70} h={16} className="tx" in={k(2, 0.72, 0.8)}>
              <Wordmark className="fg-wm" />
            </Box>
            <Box x={210} y={14} className="tx nv" in={k(2, 0.72, 0.8)}>
              Shop<span>Subscribe</span>
              <span>Brew Guides</span>
              <span>About</span>
            </Box>
            <Box x={436} y={10} w={64} h={24} className="tx cart" in={k(2, 0.74, 0.8)}>
              Cart (2)
            </Box>
            <Box x={24} y={92} w={240} className="tx hd type" in={k(2, 0.15, 0.65)}>
              Café-quality coffee, at home.
            </Box>
            <Box x={24} y={194} w={230} className="tx sb" in={k(2, 0.6, 0.72)}>
              Small-batch beans, roasted every Tuesday and at your door by Friday.
            </Box>
            <Box x={24} y={242} w={130} h={34} className="tx bt" in={k(2, 0.66, 0.72)}>
              Shop The Roast
            </Box>
            <Box x={24} y={242} w={130} h={34} className="btn-c" in={k(3, 0.25, 0.38)}>
              Shop The Roast
            </Box>
            <Box x={24} y={316} className="tx st" in={k(2, 0.78, 0.86)}>
              Roasted This Week
            </Box>

            {/* the colors */}
            <Box x={270} y={64} w={230} h={226} className="fill kraft rd" in={k(3, 0.5, 0.62)} />
            {CARDS.map((card, index) => (
              <Box key={card.name} x={card.x} y={344} w={144} h={196} className="card-c rd" in={k(3, 0.85, 0.95)}>
                <Box x={8} y={8} w={128} h={110} className="fill oat rd" />
                <Box x={10} y={128} className="tx cn" in={k(2, 0.82 + index * 0.02, 0.92)}>
                  {card.name}
                </Box>
                <Box x={10} y={146} className="tx cp" in={k(2, 0.84 + index * 0.02, 0.94)}>
                  {card.price}
                </Box>
                {/* each card's button, an instance of the button component */}
                <Box x={84} y={166} w={50} h={22} className="inst" in={k(4, 0.45 + index * 0.13, 0.52 + index * 0.13)}>
                  Add
                </Box>
                {/* the photos */}
                <Box x={8} y={8} w={128} h={110} className="ph rd" in={k(5, 0.4 + index * 0.2, 0.55 + index * 0.2)}>
                  <Image src={card.photo} alt="" fill sizes="(max-width: 1023px) 12vw, 140px" />
                </Box>
              </Box>
            ))}
            <Box x={270} y={64} w={230} h={226} className="ph rd" in={k(5, 0.15, 0.4)}>
              <Image src={svcKdBag} alt="" fill sizes="(max-width: 1023px) 22vw, 240px" />
            </Box>

            {/* selections, while the cursor works on them */}
            <Box x={0} y={0} w={520} h={560} className="sel" on={k(0, 0.1, 0.98)}>
              <em>1440 × 4120</em>
            </Box>
            <Box x={20} y={88} w={248} h={92} className="sel" on={k(2, 0.1, 0.98)} />
            <Box x={270} y={64} w={230} h={226} className="sel" on={k(3, 0.45, 0.7)} />
            <Box x={24} y={242} w={130} h={34} className="sel cmp" on={k(4, 0.05, 0.98)}>
              <em>◆ Button / Primary</em>
            </Box>
          </Box>

          {/* the mobile frame */}
          <Box x={600} y={64} w={170} h={360} className="fg-d fg-m" in={k(6, 0.05, 0.25)}>
            <Box x={0} y={0} w={170} h={360} className="cream" />
            <Box x={12} y={10} w={46} h={11} className="tx" in={k(6, 0.3, 0.42)}>
              <Wordmark className="fg-wm" />
            </Box>
            <Box x={142} y={9} w={16} h={12} className="burger" in={k(6, 0.3, 0.42)} />
            <Box x={12} y={40} w={146} className="tx hd m" in={k(6, 0.38, 0.52)}>
              Café-quality coffee, at home.
            </Box>
            <Box x={12} y={106} w={100} h={24} className="btn-c m" in={k(6, 0.48, 0.6)}>
              Shop The Roast
            </Box>
            <Box x={12} y={142} w={146} h={120} className="ph rd" in={k(6, 0.56, 0.7)}>
              <Image src={svcKdBag} alt="" fill sizes="(max-width: 1023px) 15vw, 160px" />
            </Box>
            <Box x={12} y={274} w={146} h={74} className="card-c rd m" in={k(6, 0.68, 0.84)}>
              <Box x={6} y={6} w={62} h={62} className="ph rd">
                <Image src={svcKdCup} alt="" fill sizes="70px" />
              </Box>
              <Box x={76} y={14} className="tx cn m">
                Takeaway Cup
              </Box>
              <Box x={76} y={32} className="tx cp m">
                $6
              </Box>
            </Box>
            <Box x={0} y={0} w={170} h={360} className="sel" on={k(6, 0.05, 0.98)}>
              <em>390 × 2480</em>
            </Box>
          </Box>

          {/* the prototype: the button wired to the mobile page */}
          <svg className="fg-noodle" viewBox="0 0 800 712">
            <path data-k={k(7, 0.12, 0.45)} pathLength={1} d="M194 323 C 330 323, 440 216, 596 216" />
            <circle data-k={k(7, 0.4, 0.5)} cx="598" cy="216" r="5" />
            <circle className="st" data-k={k(7, 0.08, 0.15)} cx="194" cy="323" r="5" />
          </svg>

          {/* the client looks in and leaves a comment */}
          <Box x={400} y={132} className="fg-guest" in={k(7, 0.6, 0.75)}>
            <svg viewBox="0 0 24 24">
              <path d="M3 2l17 9-7.5 2L9 21z" />
            </svg>
            <em>Client</em>
          </Box>
          <Box x={432} y={168} className="fg-note" in={k(7, 0.72, 0.86)}>
            <span className="av a2">C</span>
            Love it. Ready to build!
          </Box>
        </div>

        {/* right: the properties of what is being worked on */}
        <div className="fg-right">
          <span className="fg-tabs">
            <b>Design</b>
            <b>Prototype</b>
          </span>
          <div className="pp p0">
            <span className="fg-h">Frame</span>
            <dl>
              <dt>W</dt>
              <dd>1440</dd>
              <dt>H</dt>
              <dd>4120</dd>
            </dl>
            <span className="fg-h">Fill</span>
            <span className="sw">
              <i className="c-white" />
              FFFFFF
            </span>
          </div>
          <div className="pp p1">
            <span className="fg-h">Layout Grid</span>
            <span className="sw">
              <i className="c-grid" />
              Columns · 12
            </span>
            <dl>
              <dt>Gutter</dt>
              <dd>24</dd>
              <dt>Margin</dt>
              <dd>80</dd>
            </dl>
          </div>
          <div className="pp p2">
            <span className="fg-h">Text</span>
            <span className="fn">Fraunces</span>
            <dl>
              <dt>Weight</dt>
              <dd>Semibold</dd>
              <dt>Size</dt>
              <dd>64</dd>
              <dt>Line</dt>
              <dd>108%</dd>
            </dl>
          </div>
          <div className="pp p3">
            <span className="fg-h">Color Styles</span>
            <span className="sw">
              <i className="c-roast" />
              Roast
            </span>
            <span className="sw">
              <i className="c-terra" />
              Terracotta
            </span>
            <span className="sw">
              <i className="c-kraft" />
              Kraft
            </span>
            <span className="sw">
              <i className="c-oat" />
              Oat
            </span>
            <span className="sw">
              <i className="c-cream" />
              Cream
            </span>
          </div>
          <div className="pp p4">
            <span className="fg-h">Component</span>
            <span className="fn cmp">◆ Button / Primary</span>
            <dl>
              <dt>Variants</dt>
              <dd>Default, Hover</dd>
              <dt>Instances</dt>
              <dd>4</dd>
            </dl>
          </div>
          <div className="pp p5">
            <span className="fg-h">Fill</span>
            <span className="sw">
              <i className="c-img" />
              Image · Crop
            </span>
            <span className="fg-thumb">
              <Image src={svcKdBag} alt="" fill sizes="(max-width: 1023px) 15vw, 200px" />
            </span>
          </div>
          <div className="pp p6">
            <span className="fg-h">Frame</span>
            <dl>
              <dt>W</dt>
              <dd>390</dd>
              <dt>H</dt>
              <dd>2480</dd>
            </dl>
            <span className="fg-h">Auto Layout</span>
            <span className="sw">
              <i className="c-auto" />
              Vertical · Gap 16
            </span>
          </div>
          <div className="pp p7">
            <span className="fg-h">Interaction</span>
            <dl>
              <dt>Trigger</dt>
              <dd>On click</dd>
              <dt>Action</dt>
              <dd>Navigate to</dd>
              <dt>Page</dt>
              <dd>Mobile — Home</dd>
              <dt>Animate</dt>
              <dd>Smart · 300ms</dd>
            </dl>
          </div>
        </div>

        {/* the designer's cursor */}
        <span className="fg-cur">
          <svg viewBox="0 0 24 24">
            <path d="M3 2l17 9-7.5 2L9 21z" />
          </svg>
          <em>Naxified</em>
        </span>
      </div>

      {/* what each step is, the one playing shown */}
      <ol className="fg-cap" data-caps="">
        {FIGMA_STEPS.map((step, index) => (
          <li key={step.page}>
            <span className="n">{String(index + 1).padStart(2, "0")}</span>
            <b>{step.title}</b>
            <span>{step.text}</span>
          </li>
        ))}
      </ol>
    </AutoStory>
  );
}
