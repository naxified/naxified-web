import type { CaseStudy } from "@/content/projects/caseStudies";
import elleryHero from "@/assets/case-studies/ellery/hero.webp";
import elleryHeroBackdrop from "@/assets/case-studies/ellery/hero-backdrop.webp";
import ellerySceneFramed from "@/assets/case-studies/ellery/scene-framed.webp";
import ellerySceneIso from "@/assets/case-studies/ellery/scene-iso.webp";
import elleryPage from "@/assets/projects/ellery.webp";

// The Ellery Pools case study: a concept design for a fictional brand (from the client's design canvas, asked by the
// client: every design is its own project). The page says so; names, people, reviews and numbers are sample content.
export const elleryCaseStudy: CaseStudy = {
  slug: "ellery-pools",
  name: "Ellery Pools",
  description: "A concept homepage Naxified designed for Ellery Pools, a fictional national pool builder, where one address field starts a free 3D design.",
  title: "One Address Field",
  accent: "Starts The Whole Pool.",
  lead: "Ellery Pools is a fictional national pool builder, made up for this concept. We designed a homepage where a visitor types their address and a local designer draws a pool for that exact yard, in 3D and free.",
  facts: [
    { label: "Client", value: "Ellery Pools (Fictional)" },
    { label: "Industry", value: "Pool Builder Concept" },
    { label: "Location", value: "United States" },
    { label: "Services", value: "Concept Website Design" },
  ],
  scene: ellerySceneFramed,
  sceneAlt: "Ellery Pools concept homepage design on a desktop screen",
  brief: {
    title: ["Turn Browsers", "Into Backyards."],
    text: "Most visitors are dreaming, not buying. The page had to give them something worth more than a brochure, and ask for as little as possible in return.",
  },
  approach: {
    title: ["Ask For An Address,", "Give Back A Design."],
    text: "We centred the hero on one field. An address is easy to give and the free 3D design is a clear reason to give it, so the first step feels like a gift, not a sales call.",
  },
  decisions: {
    title: "Three Decisions",
    accent: "On The First Screen.",
    lead: "Before anyone scrolls, the Ellery homepage paints the summer, asks for one address and shows how many families already said yes. Hover a decision to find it on the page.",
    path: ["Ellery Pools", "Homepage", "Desktop"],
    screen: elleryHero,
    screenAlt: "The Ellery Pools homepage hero, with three design decisions highlighted",
    screenWidth: 1200,
    viewHeight: 730,
    backdrop: elleryHeroBackdrop,
    layers: [
      { name: "Background Photo", kind: "image", file: "ellery-hero.jpg", rect: { x: 0, y: 0, w: 1200, h: 730 } },
      { name: "Header Bar", kind: "shape", rect: { x: 87, y: 33, w: 1027, h: 60 } },
      { name: "Logo", kind: "image", file: "ellery-logo.svg", rect: { x: 112, y: 52, w: 103, h: 23 } },
      { name: "Menu", kind: "text", rect: { x: 298, y: 45, w: 636, h: 37 } },
      { name: "Free 3D Design Button", kind: "shape", rect: { x: 950, y: 42, w: 157, h: 42 } },
      { name: "Headline", kind: "text", rect: { x: 259, y: 212, w: 682, h: 150 } },
      { name: "Intro", kind: "text", rect: { x: 325, y: 384, w: 550, h: 49 } },
      { name: "Address Bar", kind: "shape", rect: { x: 287, y: 457, w: 627, h: 85 } },
      { name: "Reviews", kind: "shape", rect: { x: 293, y: 552, w: 583, h: 47 } },
      { name: "Text", kind: "text", rect: { x: 586, y: 565, w: 300, h: 21 } },
    ],
    marks: [
      {
        decision: 1,
        label: "Headline",
        pin: "ps-tr",
        size: "702 × 242",
        box: { left: "20.75%", top: "27.671%", width: "58.5%", height: "33.151%" },
        crop: { width: "170.94%", left: "-35.47%", top: "-83.471%" },
      },
      {
        decision: 2,
        label: "Address Bar",
        pin: "ps-t",
        size: "627 × 85",
        box: { left: "23.917%", top: "62.603%", width: "52.25%", height: "11.644%" },
        crop: { width: "191.388%", left: "-45.774%", top: "-537.647%" },
      },
      {
        decision: 3,
        label: "Reviews",
        pin: "ps-t",
        size: "583 × 47",
        box: { left: "24.417%", top: "75.616%", width: "48.583%", height: "6.438%" },
        crop: { width: "205.832%", left: "-50.257%", top: "-1174.468%" },
      },
    ],
    items: [
      {
        where: "The Headline",
        title: "Summer, Not A Sales Pitch",
        text: "“Summer Starts in Your Own Backyard” sits centred over a finished pool, with “Backyard” in Ellery blue and the free, no-obligation 3D design promised beneath it.",
      },
      {
        where: "The Address Bar",
        title: "One Field Instead Of A Form",
        text: "Typing an address and pressing “Get My Free 3D Design” is the whole first step. The design for that exact yard is the reason to do it.",
      },
      {
        where: "The Reviews",
        title: "Proof Under The Button",
        text: "4.8 from 3,010 Google and Facebook reviews, with customer faces, sits right under the address bar, where a first-time visitor hesitates.",
      },
    ],
  },
  fullPage: { screen: elleryPage, screenAlt: "Full Ellery Pools concept homepage" },
  result: {
    title: ["A Dream With", "A First Step."],
    text: "The concept turns a browsing visit into a design request, with one field, one promise and a lot of proof.",
    scene: ellerySceneIso,
    sceneAlt: "Ellery Pools concept pages shown in a perspective layout",
  },
  next: {
    slug: "whitcomb-pools-and-spas",
    name: "Whitcomb Pools & Spas",
    line: "That Feels Built To Last.",
    text: "A classic serif headline and a strip of crews, memberships and family history make a New England builder feel built to last.",
  },
};
