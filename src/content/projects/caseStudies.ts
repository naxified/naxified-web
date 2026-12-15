import type { StaticImageData } from "next/image";
import gpaHero from "@/assets/case-studies/gpa/hero.webp";
import gpaHeroBackdrop from "@/assets/case-studies/gpa/hero-backdrop.webp";
import gpaPhone from "@/assets/case-studies/gpa/phone.webp";
import gpaSceneFramed from "@/assets/case-studies/gpa/scene-framed.webp";
import gpaSceneIso from "@/assets/case-studies/gpa/scene-iso.webp";
import projectGpa from "@/assets/projects/gpa.webp";
import type { PxRect } from "@/lib/crop";
import { aggCaseStudy } from "./case-studies/agg";
import { altoCaseStudy } from "./case-studies/alto";
import { morrowCaseStudy } from "./case-studies/morrow";
import { tempoCaseStudy } from "./case-studies/tempo";
import { culturefitCaseStudy } from "./case-studies/culturefit";
import { caymanCaseStudy } from "./case-studies/cayman";
import { graceCaseStudy } from "./case-studies/grace";
import { zeifmansCaseStudy } from "./case-studies/zeifmans";
import { fluffyCaseStudy } from "./case-studies/fluffy";
import { empoweredCaseStudy } from "./case-studies/empowered";
import { nobleCaseStudy } from "./case-studies/noble";
import { prestigeCaseStudy } from "./case-studies/prestige";
import { warrenCaseStudy } from "./case-studies/warren";
import { arpinCaseStudy } from "./case-studies/arpin";
import { ssusaCaseStudy } from "./case-studies/ssusa";
import { petsloungeCaseStudy } from "./case-studies/petslounge";
import { cohenCaseStudy } from "./case-studies/cohen";
import { scrubbyCaseStudy } from "./case-studies/scrubby";
import { caninesCaseStudy } from "./case-studies/canines";
import { petbeautyCaseStudy } from "./case-studies/petbeauty";
import { calderCaseStudy } from "./case-studies/calder";
import { elleryCaseStudy } from "./case-studies/ellery";
import { whitcombCaseStudy } from "./case-studies/whitcomb";
import { langfordCaseStudy } from "./case-studies/langford";
import { ashcroftCaseStudy } from "./case-studies/ashcroft";
import { thayerCaseStudy } from "./case-studies/thayer";
import { tolliverCaseStudy } from "./case-studies/tolliver";
import { hartwellCaseStudy } from "./case-studies/hartwell";
import { baylineCaseStudy } from "./case-studies/bayline";
import { marlowCaseStudy } from "./case-studies/marlow";
import { whitcombeCaseStudy } from "./case-studies/whitcombe";
import { ashfordCaseStudy } from "./case-studies/ashford";
import { lindenCaseStudy } from "./case-studies/linden";
import { hollisCaseStudy } from "./case-studies/hollis";
import { delmarCaseStudy } from "./case-studies/delmar";
import { brennanCaseStudy } from "./case-studies/brennan";

// The case studies, one per project, in the order of the projects page, all in the shape of the
// "Case Study · GPA LLP" artboard (the others in ./case-studies/, asked by the client).
// The artboard still asks for the project year, the client's brief in their own words, a measured result and a
// client quote; those are left out until the client supplies them, never shown as placeholders.

// A two-line heading, broken where the artboard breaks it.
type TwoLines = [string, string];

// One decision marked on the first screen: where its box sits over the screenshot (% of the screenshot), how
// the crop inside the box lines up with it, and where its label pin goes.
export type CaseMark = {
  decision: 1 | 2 | 3;
  // the pin's text beside the number; none for a second box of the same decision
  label?: string;
  pin: "ps-t" | "ps-tr" | "ps-l";
  // the box's size on the real page, in px, shown under it
  size: string;
  box: { left: string; top: string; width: string; height: string };
  crop: { width: string; left: string; top: string };
};

export type CaseDecision = { where: string; title: string; text: string };

// One object on the first screen, in px on the screenshot, in the order the cursor adds it to the blank
// artboard: top to bottom, as a designer builds a screen. An image is carried in as a file and dropped (file
// names it), text is clicked in and typed, a shape (button, menu, card) is drawn and filled.
export type CaseLayer = { name: string; kind: "image" | "text" | "shape"; file?: string; rect: PxRect };

export type CaseStudy = {
  slug: string;
  name: string;
  description: string;
  title: string;
  accent: string;
  lead: string;
  facts: { label: string; value: string }[];
  scene: StaticImageData;
  sceneAlt: string;
  brief: { title: TwoLines; text: string };
  approach: { title: TwoLines; text: string };
  decisions: {
    title: string;
    accent: string;
    lead: string;
    // the path in the review window's bar
    path: string[];
    screen: StaticImageData;
    screenAlt: string;
    // the screenshot's width and how much of its top the review window shows, in px
    screenWidth: number;
    viewHeight: number;
    // the screenshot with every word, button and card taken out (inpainted), the photo the cursor starts from
    backdrop: StaticImageData;
    // the first screen, piece by piece, as the cursor builds it from a blank artboard (the first is the backdrop)
    layers: CaseLayer[];
    marks: CaseMark[];
    items: CaseDecision[];
  };
  // the phone version, where the client supplied one; without it the full page takes the whole width
  fullPage: { screen: StaticImageData; screenAlt: string; phone?: StaticImageData; phoneAlt?: string };
  result: { title: TwoLines; text: string; scene: StaticImageData; sceneAlt: string };
  // the next case study, in the order of the projects page
  next: { slug: string; name: string; line: string; text: string };
};

export const CASE_STUDIES: CaseStudy[] = [
  morrowCaseStudy,
  altoCaseStudy,
  tempoCaseStudy,
  {
    slug: "gpa-llp",
    name: "GPA LLP",
    description:
      "How Naxified designed a website for GPA LLP, a CPA firm in Edmonton and Sherwood Park, Alberta, that makes a numbers-first firm feel human and easy to contact.",
    title: "Making An Accounting Firm",
    accent: "Easy To Choose.",
    lead: "GPA LLP is a CPA firm in Edmonton and Sherwood Park, Alberta. We designed a website that makes a careful, numbers-first business feel human and easy to contact.",
    facts: [
      { label: "Client", value: "GPA LLP" },
      { label: "Industry", value: "Accounting And Advisory" },
      { label: "Location", value: "Edmonton, Canada" },
      { label: "Services", value: "Website Design" },
    ],
    scene: gpaSceneFramed,
    sceneAlt: "GPA LLP homepage design on a desktop screen",
    brief: {
      title: ["Look Established,", "Feel Approachable."],
      text: "Accounting buyers compare firms on trust. The site had to show credentials and experience without feeling cold, and make booking a consultation the obvious next step.",
    },
    approach: {
      title: ["Design Around The", "Moment Of Doubt."],
      text: "We planned every section around the questions a business owner asks before choosing an accountant: are they qualified, do they work with businesses like mine and how do I start. Each answer sits where that doubt shows up.",
    },
    decisions: {
      title: "Three Decisions",
      accent: "On The First Screen.",
      lead: "Before anyone scrolls, the GPA homepage makes a promise, shows one next step and backs it with proof. Hover a decision to find it on the page.",
      path: ["GPA LLP", "Homepage", "Desktop"],
      screen: gpaHero,
      screenAlt: "The GPA LLP homepage hero, with three design decisions highlighted",
      screenWidth: 1600,
      viewHeight: 900,
      backdrop: gpaHeroBackdrop,
      layers: [
        { name: "Background Photo", kind: "image", file: "hero-photo.jpg", rect: { x: 0, y: 0, w: 1600, h: 900 } },
        { name: "Location", kind: "text", rect: { x: 114, y: 10, w: 260, h: 30 } },
        { name: "Phone", kind: "text", rect: { x: 394, y: 10, w: 134, h: 30 } },
        { name: "Email", kind: "text", rect: { x: 547, y: 10, w: 120, h: 30 } },
        { name: "Membership", kind: "text", rect: { x: 1064, y: 10, w: 256, h: 30 } },
        { name: "Client Portal", kind: "text", rect: { x: 1331, y: 10, w: 157, h: 30 } },
        { name: "Divider", kind: "text", rect: { x: 108, y: 46, w: 1384, h: 6 } },
        { name: "Logo", kind: "image", file: "gpa-logo.svg", rect: { x: 110, y: 78, w: 176, h: 68 } },
        { name: "Menu", kind: "shape", rect: { x: 338, y: 78, w: 788, h: 66 } },
        { name: "Phone Button", kind: "shape", rect: { x: 1182, y: 78, w: 68, h: 66 } },
        { name: "Booking Button", kind: "shape", rect: { x: 1250, y: 78, w: 238, h: 66 } },
        { name: "Eyebrow", kind: "text", rect: { x: 112, y: 290, w: 370, h: 36 } },
        { name: "Headline", kind: "text", rect: { x: 110, y: 344, w: 746, h: 106 } },
        { name: "Headline, Line 2", kind: "text", rect: { x: 110, y: 450, w: 498, h: 130 } },
        { name: "Intro", kind: "text", rect: { x: 110, y: 594, w: 598, h: 102 } },
        { name: "Client Review", kind: "shape", rect: { x: 1121, y: 580, w: 368, h: 288 } },
        { name: "Booking Button", kind: "shape", rect: { x: 112, y: 728, w: 234, h: 74 } },
        { name: "Arrow Button", kind: "shape", rect: { x: 343, y: 728, w: 74, h: 74 } },
        { name: "Explore Button", kind: "shape", rect: { x: 422, y: 728, w: 200, h: 74 } },
      ],
      marks: [
        {
          decision: 1,
          label: "Headline",
          pin: "ps-tr",
          size: "762 × 237",
          box: { left: "6.625%", top: "38.111%", width: "47.625%", height: "26.333%" },
          crop: { width: "209.974%", left: "-13.911%", top: "-144.726%" },
        },
        {
          decision: 2,
          pin: "ps-l",
          size: "240 × 66",
          box: { left: "78%", top: "8.667%", width: "15%", height: "7.333%" },
          crop: { width: "666.667%", left: "-520%", top: "-118.182%" },
        },
        {
          decision: 2,
          label: "Booking Button",
          pin: "ps-t",
          size: "313 × 77",
          box: { left: "6.813%", top: "80.778%", width: "19.563%", height: "8.556%" },
          crop: { width: "511.182%", left: "-34.824%", top: "-944.156%" },
        },
        {
          decision: 3,
          label: "Client Review",
          pin: "ps-t",
          size: "397 × 285",
          box: { left: "69.813%", top: "64.556%", width: "24.813%", height: "31.667%" },
          crop: { width: "403.023%", left: "-281.36%", top: "-203.86%" },
        },
      ],
      items: [
        {
          where: "The Headline",
          title: "A Promise In Five Words",
          text: "“Accountants you can rely on.” The last two words turn from clean type to a soft italic, so a numbers business sounds personal before anyone reads on.",
        },
        {
          where: "The Booking Button",
          title: "One Next Step, Everywhere",
          text: "“Book a consultation” is the same soft blue button in the menu and in the hero, so visitors always know how to start and never have to look for it.",
        },
        {
          where: "The Client Review",
          title: "Proof Beside The Ask",
          text: "A five-star review from a named client sits level with the booking button, at the exact moment a visitor is deciding whether to call.",
        },
      ],
    },
    fullPage: { screen: projectGpa, screenAlt: "Full GPA LLP homepage", phone: gpaPhone, phoneAlt: "GPA LLP homepage on a phone" },
    result: {
      title: ["A Website That", "Earns The Call."],
      text: "The new site gives GPA a clear first impression, one consistent path to booking and proof placed where it matters.",
      scene: gpaSceneIso,
      sceneAlt: "GPA LLP pages shown in an isometric layout",
    },
    next: {
      slug: "agg-legal-staffing",
      name: "AGG Legal Staffing",
      line: "Two Doors, One Site.",
      text: "Two audiences, two doors. Hiring firms and legal professionals each get their own path from the very first screen.",
    },
  },
  aggCaseStudy,
  culturefitCaseStudy,
  caymanCaseStudy,
  graceCaseStudy,
  zeifmansCaseStudy,
  fluffyCaseStudy,
  empoweredCaseStudy,
  nobleCaseStudy,
  prestigeCaseStudy,
  warrenCaseStudy,
  arpinCaseStudy,
  ssusaCaseStudy,
  petsloungeCaseStudy,
  cohenCaseStudy,
  scrubbyCaseStudy,
  caninesCaseStudy,
  petbeautyCaseStudy,
  calderCaseStudy,
  elleryCaseStudy,
  whitcombCaseStudy,
  langfordCaseStudy,
  ashcroftCaseStudy,
  thayerCaseStudy,
  tolliverCaseStudy,
  hartwellCaseStudy,
  baylineCaseStudy,
  marlowCaseStudy,
  whitcombeCaseStudy,
  ashfordCaseStudy,
  lindenCaseStudy,
  hollisCaseStudy,
  delmarCaseStudy,
  brennanCaseStudy,
];

export function getCaseStudy(slug: string): CaseStudy | undefined {
  return CASE_STUDIES.find((study) => study.slug === slug);
}
