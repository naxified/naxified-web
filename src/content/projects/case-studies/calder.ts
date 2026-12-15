import type { CaseStudy } from "@/content/projects/caseStudies";
import calderHero from "@/assets/case-studies/calder/hero.webp";
import calderHeroBackdrop from "@/assets/case-studies/calder/hero-backdrop.webp";
import calderSceneFramed from "@/assets/case-studies/calder/scene-framed.webp";
import calderSceneIso from "@/assets/case-studies/calder/scene-iso.webp";
import calderPage from "@/assets/projects/calder.webp";

// The Calder Pools case study: a concept design for a fictional brand (from the client's design canvas, asked by the
// client: every design is its own project). The page says so; names, people, reviews and numbers are sample content.
export const calderCaseStudy: CaseStudy = {
  slug: "calder-pools",
  name: "Calder Pools",
  description:
    "A concept homepage Naxified designed for Calder Pools, a fictional family pool builder in Sydney’s Hills District, built around a fixed-price quote.",
  title: "A Family Pool Builder",
  accent: "Quoted On The First Screen.",
  lead: "Calder Pools is a fictional family pool builder in Sydney’s Hills District, made up for this concept. We designed a homepage where the fixed-price quote, the family name and the owner on site are all there before the first scroll.",
  facts: [
    { label: "Client", value: "Calder Pools (Fictional)" },
    { label: "Industry", value: "Pool Builder Concept" },
    { label: "Location", value: "Hills District, Sydney" },
    { label: "Services", value: "Concept Website Design" },
  ],
  scene: calderSceneFramed,
  sceneAlt: "Calder Pools concept homepage design on a desktop screen",
  brief: {
    title: ["Win The Quote", "Before The Call."],
    text: "Pool buyers get three quotes and trust the builder who feels most accountable. The page had to put a real person behind the price and make asking for a quote feel safe and quick.",
  },
  approach: {
    title: ["Put The Owner", "On The Form."],
    text: "We made the quote form the hero instead of a photo caption. Daniel Calder’s face sits on it with a one-business-day reply, and the headline turns “family business” into a promise about the buyer’s own family.",
  },
  decisions: {
    title: "Three Decisions",
    accent: "On The First Screen.",
    lead: "Before anyone scrolls, the Calder homepage states who builds the pool, asks for the quote and offers a site visit with proof beside it. Hover a decision to find it on the page.",
    path: ["Calder Pools", "Homepage", "Desktop"],
    screen: calderHero,
    screenAlt: "The Calder Pools homepage hero, with three design decisions highlighted",
    screenWidth: 1200,
    viewHeight: 733,
    backdrop: calderHeroBackdrop,
    layers: [
      { name: "Background Photo", kind: "image", file: "calder-hero.jpg", rect: { x: 0, y: 0, w: 1200, h: 733 } },
      { name: "Logo", kind: "image", file: "calder-logo.svg", rect: { x: 53, y: 25, w: 145, h: 26 } },
      { name: "Menu", kind: "text", rect: { x: 378, y: 21, w: 445, h: 33 } },
      { name: "Phone", kind: "text", rect: { x: 846, y: 20, w: 140, h: 35 } },
      { name: "Get A Quote Button", kind: "shape", rect: { x: 1004, y: 17, w: 142, h: 42 } },
      { name: "Quote Form", kind: "shape", rect: { x: 787, y: 203, w: 347, h: 470 } },
      { name: "Headline", kind: "text", rect: { x: 53, y: 375, w: 667, h: 143 } },
      { name: "Intro", kind: "text", rect: { x: 53, y: 538, w: 450, h: 72 } },
      { name: "Site Visit", kind: "shape", rect: { x: 43, y: 630, w: 467, h: 67 } },
    ],
    marks: [
      {
        decision: 1,
        label: "Headline",
        pin: "ps-tr",
        size: "677 × 250",
        box: { left: "3.583%", top: "49.795%", width: "56.417%", height: "34.106%" },
        crop: { width: "177.253%", left: "-6.352%", top: "-146%" },
      },
      {
        decision: 2,
        label: "Quote Form",
        pin: "ps-l",
        size: "347 × 470",
        box: { left: "65.583%", top: "27.694%", width: "28.917%", height: "64.12%" },
        crop: { width: "345.821%", left: "-226.801%", top: "-43.191%" },
      },
      {
        decision: 3,
        label: "Site Visit",
        pin: "ps-t",
        size: "467 × 67",
        box: { left: "3.583%", top: "85.948%", width: "38.917%", height: "9.141%" },
        crop: { width: "256.959%", left: "-9.208%", top: "-940.299%" },
      },
    ],
    items: [
      {
        where: "The Headline",
        title: "A Family Name, Made Personal",
        text: "“Built by our family, swum in by yours.” turns the family business into a promise, with “Yours.” set in the brand’s pool blue and a line about fixed prices and Daniel on site beneath it.",
      },
      {
        where: "The Quote Form",
        title: "The Form Is The Hero",
        text: "Name, phone, suburb, pool type and a note about the yard sit on the first screen, signed with Daniel’s photo and a reply within one business day, so asking costs nothing.",
      },
      {
        where: "The Site Visit",
        title: "A Second Door, With Proof",
        text: "“Book A Free Site Visit” is for owners who’d rather talk in the yard, and the 4.9 rating from 286 Google and Facebook reviews sits right beside it.",
      },
    ],
  },
  fullPage: { screen: calderPage, screenAlt: "Full Calder Pools concept homepage" },
  result: {
    title: ["A Builder You Can", "Put A Face To."],
    text: "The concept gives a small builder a first screen that feels accountable: a named owner, a fixed price and two easy ways to start.",
    scene: calderSceneIso,
    sceneAlt: "Calder Pools concept pages shown in a perspective layout",
  },
  next: {
    slug: "ellery-pools",
    name: "Ellery Pools",
    line: "Starts The Whole Pool.",
    text: "One address field starts a free 3D pool design, with 3,010 reviews sitting right under the button.",
  },
};
