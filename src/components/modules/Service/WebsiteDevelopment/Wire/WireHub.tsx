import type { CSSProperties, ReactNode } from "react";
import Image, { type StaticImageData } from "next/image";
import svcKdBag from "@/assets/services/pages/kd-bag.webp";
import svcKdCup from "@/assets/services/pages/kd-cup.webp";
import toolsGanalytics from "@/assets/tools/ganalytics.svg";
import toolsGohighlevel from "@/assets/tools/gohighlevel.svg";
import toolsHubspot from "@/assets/tools/hubspot.svg";
import toolsMake from "@/assets/tools/make.svg";
import toolsN8n from "@/assets/tools/n8n.svg";
import toolsWhatsapp from "@/assets/tools/whatsapp.svg";
import { KORDAL_WORD, KORDAL_WORD_BEAN } from "@/components/modules/Service/BrandIdentity/Desk/kordal";
import { AutoStory } from "@/components/shared/AutoStory/AutoStory";
import { INTEGRATIONS, type Integration } from "@/content/services/integrations";

// When something happens: during step `step` (0 to 4), from `from` to `to` of that step.
const k = (step: number, from: number, to: number) => `${step}:${from}:${to}`;

const LOGOS: Record<Integration["tool"], StaticImageData[]> = {
  hubspot: [toolsHubspot],
  gohighlevel: [toolsGohighlevel],
  whatsapp: [toolsWhatsapp],
  ganalytics: [toolsGanalytics],
  automation: [toolsMake, toolsN8n],
};

// the tools' rows on the stage (1200 × 600), and where the hub sits
const ROWS = [92, 196, 300, 404, 508];
const HUB = { x: 600, y: 300 };

// the visitor's pointer in the browser, step by step
const PATH = [
  { at: 0, x: 330, y: 470 },
  { at: 0.08, x: 210, y: 211 },
  { at: 0.22, x: 210, y: 271 },
  { at: 0.38, x: 140, y: 431 },
  { at: 1.05, x: 140, y: 431 },
  { at: 1.15, x: 324, y: 211 },
  { at: 1.26, x: 242, y: 321 },
  { at: 1.38, x: 160, y: 391 },
  { at: 2.04, x: 420, y: 500 },
  { at: 2.12, x: 420, y: 500 },
  { at: 2.22, x: 320, y: 432 },
  { at: 2.36, x: 422, y: 432 },
  { at: 2.9, x: 422, y: 432 },
  { at: 3.08, x: 250, y: 330 },
  { at: 3.5, x: 250, y: 330 },
  { at: 4.1, x: 190, y: 251 },
  { at: 4.38, x: 385, y: 251 },
  { at: 5, x: 385, y: 251 },
];

type BoxProps = { x: number; y: number; w?: number; h?: number; className?: string; at?: string; on?: string; out?: string; children?: ReactNode };

// One positioned piece of the stage, in its units.
function Box({ x, y, w, h, className = "", at, on, out, children }: BoxProps) {
  const place = { "--x": x, "--y": y, ...(w === undefined ? {} : { "--w": w }), ...(h === undefined ? {} : { "--h": h }) } as CSSProperties;
  return (
    <span className={`wh-a ${className}`} style={place} data-k={at} data-on={on} data-x={out}>
      {children}
    </span>
  );
}

// Typed text: it writes itself over its share of the step.
function Typed({ x, y, at, out, children }: { x: number; y: number; at: string; out?: string; children: ReactNode }) {
  return (
    <Box x={x} y={y} className="typed" at={at} on={at} out={out}>
      {children}
    </Box>
  );
}

// Website Development, "Connected To The Tools You Already Use" (asked by the client, in place of the artboard's rows):
// a hub. On the left, the Kordal site in a browser, where a visitor's pointer sends an enquiry, books a call, opens
// the chat, browses and signs up; each event travels into the Naxified hub in the middle and out along a curve to the
// tool it belongs in on the right, which lights up and says what arrived. It plays on its own while on screen. The
// list under the stage carries the words, the one playing marked; the stage itself is decoration. Without
// JavaScript, or with reduced motion, it shows every connection at rest.
export function WireHub() {
  return (
    <AutoStory className="wh-run" steps={INTEGRATIONS.length} stepMs={3400} holdStart={400} holdEnd={900} watch=".wh-stage" path={PATH} pointer=".wh-cur">
      <div className="wh-stage" aria-hidden="true">
        {/* the site, in a browser */}
        <Box x={30} y={50} w={440} h={500} className="wh-br">
          <span className="bar">
            <i />
            <i />
            <i />
            <em>kordal.example</em>
          </span>
          <span className="nav">
            <svg viewBox="-4 -78 344 82">
              <path d={KORDAL_WORD} />
              <path fillRule="evenodd" d={KORDAL_WORD_BEAN} />
            </svg>
            <span>Shop</span>
            <span>Book</span>
            <span>Contact</span>
          </span>
        </Box>

        {/* 1: the contact form */}
        <span className="wh-p p0">
          <Box x={60} y={146} className="h">
            Get In Touch
          </Box>
          <Box x={60} y={190} w={380} h={42} className="fld" />
          <Typed x={76} y={202} at={k(0, 0.08, 0.2)}>
            Sam Carter
          </Typed>
          <Box x={60} y={250} w={380} h={42} className="fld" />
          <Typed x={76} y={262} at={k(0, 0.22, 0.34)}>
            sam@email.com
          </Typed>
          <Box x={60} y={310} w={380} h={82} className="fld" />
          <Typed x={76} y={322} at={k(0, 0.26, 0.38)}>
            Do you do wholesale orders?
          </Typed>
          <Box x={60} y={410} w={170} h={42} className="go" on={k(0, 0.38, 0.48)}>
            Send Inquiry
          </Box>
        </span>

        {/* 2: the booking */}
        <span className="wh-p p1">
          <Box x={60} y={146} className="h">
            Book A Tasting Call
          </Box>
          {["Mon", "Tue", "Wed", "Thu", "Fri"].map((day, index) => (
            <Box
              key={day}
              x={60 + index * 76}
              y={190}
              w={68}
              h={42}
              className={index === 3 ? "chip pick" : "chip"}
              at={index === 3 ? k(1, 0.14, 0.18) : undefined}
            >
              {day}
            </Box>
          ))}
          {["10:00 AM", "11:30 AM", "1:00 PM", "2:00 PM", "3:30 PM", "5:00 PM"].map((time, index) => (
            <Box
              key={time}
              x={60 + (index % 3) * 124}
              y={252 + Math.floor(index / 3) * 50}
              w={116}
              h={40}
              className={index === 4 ? "chip pick" : "chip"}
              at={index === 4 ? k(1, 0.25, 0.29) : undefined}
            >
              {time}
            </Box>
          ))}
          <Box x={60} y={370} w={200} h={42} className="go" on={k(1, 0.38, 0.48)}>
            Confirm Booking
          </Box>
        </span>

        {/* 3: the chat, a small assistant on the site */}
        <span className="wh-p p2">
          <Box x={60} y={146} w={200} h={26} className="ghost" />
          <Box x={60} y={182} w={130} h={26} className="ghost" />
          <Box x={60} y={230} w={130} h={150} className="ph">
            <Image src={svcKdCup} alt="" fill sizes="(max-width: 1023px) 15vw, 140px" />
          </Box>
          <Box x={204} y={140} w={246} h={322} className="chat" at={k(2, 0.08, 0.18)}>
            <span className="top">
              <i className="av">K</i>
              <span>
                <b>Kordal Assistant</b>
                <small>Online</small>
              </span>
            </span>
          </Box>
          <Box x={216} y={204} w={176} className="msg bot" at={k(2, 0.16, 0.24)}>
            Hi! Looking for beans or a gift?
          </Box>
          <Box x={268} y={262} w={170} className="msg me" at={k(2, 0.4, 0.46)}>
            Do you ship to Edmonton?
          </Box>
          <Box x={216} y={312} w={52} h={30} className="msg bot dots" on={k(2, 0.48, 0.64)}>
            <i />
            <i />
            <i />
          </Box>
          <Box x={216} y={312} w={196} className="msg bot" at={k(2, 0.64, 0.72)}>
            Yes, across Canada. Our team will message you on WhatsApp.
          </Box>
          <Box x={216} y={414} w={222} h={36} className="input" />
          <Typed x={230} y={424} at={k(2, 0.22, 0.36)} out={k(2, 0.38, 0.42)}>
            Do you ship to Edmonton?
          </Typed>
          <Box x={408} y={418} w={28} h={28} className="send" on={k(2, 0.36, 0.44)}>
            <svg viewBox="0 0 24 24">
              <path d="M4 12 20 4l-6 16-2.5-6.5z" />
            </svg>
          </Box>
          <Box x={398} y={478} w={44} h={44} className="bubble" on={k(2, 0.02, 0.1)}>
            <svg viewBox="0 0 24 24">
              <path d="M4 5h16v11H9l-5 4z" />
            </svg>
          </Box>
        </span>

        {/* 4: a visit */}
        <span className="wh-p p3">
          <span className="scroll" data-k={k(3, 0.05, 0.4)}>
            <Box x={60} y={150} w={380} className="hd">
              Café-quality coffee, at home.
            </Box>
            <Box x={60} y={230} w={380} h={190} className="ph">
              <Image src={svcKdBag} alt="" fill sizes="(max-width: 1023px) 30vw, 380px" />
            </Box>
            <Box x={60} y={440} w={182} h={120} className="ghost" />
            <Box x={258} y={440} w={182} h={120} className="ghost" />
          </span>
          <Box x={300} y={146} className="pv" on={k(3, 0.3, 0.6)}>
            page_view
          </Box>
        </span>

        {/* 5: the newsletter */}
        <span className="wh-p p4">
          <Box x={60} y={160} className="h">
            Fresh Roast News
          </Box>
          <Box x={60} y={196} w={380} className="sub">
            A short note when a new roast is ready.
          </Box>
          <Box x={60} y={230} w={260} h={42} className="fld" />
          <Typed x={76} y={242} at={k(4, 0.08, 0.3)}>
            sam@email.com
          </Typed>
          <Box x={330} y={230} w={110} h={42} className="go" on={k(4, 0.38, 0.48)}>
            Subscribe
          </Box>
          <Box x={60} y={300} w={380} h={180} className="ghost" />
        </span>

        {/* the wires: from the site into the hub, and out to each tool */}
        <svg className="wh-wires" viewBox="0 0 1200 600">
          <path className="base" d={`M470 ${HUB.y} H${HUB.x - 54}`} />
          {ROWS.map((y) => (
            <path key={y} className="base" d={`M${HUB.x + 54} ${HUB.y} C ${HUB.x + 140} ${HUB.y}, ${HUB.x + 150} ${y}, 822 ${y}`} />
          ))}
          {INTEGRATIONS.map((item, index) => (
            <path key={`in${item.tool}`} className="beam" pathLength={1} data-k={k(index, 0.45, 0.58)} d={`M470 ${HUB.y} H${HUB.x - 54}`} />
          ))}
          {ROWS.map((y, index) => (
            <path
              key={`out${y}`}
              className="beam"
              pathLength={1}
              data-k={k(index, 0.6, 0.78)}
              d={`M${HUB.x + 54} ${HUB.y} C ${HUB.x + 140} ${HUB.y}, ${HUB.x + 150} ${y}, 822 ${y}`}
            />
          ))}
        </svg>

        {/* the hub */}
        {INTEGRATIONS.map((item, index) => (
          <Box key={item.tool} x={HUB.x - 54} y={HUB.y - 54} w={108} h={108} className="wh-ping" on={k(index, 0.55, 0.75)} />
        ))}
        <Box x={HUB.x - 54} y={HUB.y - 54} w={108} h={108} className="wh-hub">
          <svg viewBox="0 0 24 24">
            <circle cx="6" cy="6" r="2.4" />
            <circle cx="18" cy="12" r="2.4" />
            <circle cx="6" cy="18" r="2.4" />
            <path d="M8.2 7.1 15.8 10.9M8.2 16.9 15.8 13.1" />
          </svg>
        </Box>
        <Box x={HUB.x - 70} y={HUB.y + 66} w={140} className="wh-hl">
          Naxified connects
        </Box>

        {/* the tools */}
        {INTEGRATIONS.map((item, index) => (
          <Box key={item.tool} x={822} y={(ROWS[index] ?? 0) - 30} w={360} h={60} className="wh-tool" on={k(index, 0.76, 1)}>
            <span className="ic">
              {LOGOS[item.tool].map((logo) => (
                <Image key={logo.src} src={logo} alt="" />
              ))}
            </span>
            <span className="tx">
              <b>{item.toolName}</b>
              <small>{item.toolText}</small>
            </span>
            <em>{item.arrives}</em>
          </Box>
        ))}

        <span className="wh-cur">
          <svg viewBox="0 0 24 24">
            <path d="M3 2l17 9-7.5 2L9 21z" />
          </svg>
        </span>
      </div>

      {/* the five connections, the one playing marked */}
      <ol className="wh-list" data-steps="">
        {INTEGRATIONS.map((item) => (
          <li key={item.tool}>
            <b>{item.event}</b>
            <span className="ar" aria-hidden="true">
              →
            </span>
            <b>{item.toolName}</b>
            <small>{item.toolText}</small>
          </li>
        ))}
      </ol>
    </AutoStory>
  );
}
