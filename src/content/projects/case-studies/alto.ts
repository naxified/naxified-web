import type { CaseStudy } from "@/content/projects/caseStudies";
import altoHero from "@/assets/case-studies/alto/hero.webp";
import altoHeroBackdrop from "@/assets/case-studies/alto/hero-backdrop.webp";
import altoSceneFramed from "@/assets/case-studies/alto/scene-framed.webp";
import altoSceneIso from "@/assets/case-studies/alto/scene-iso.webp";
import altoPage from "@/assets/projects/alto.webp";

// The Alto Coffee case study, in the shape of the GPA LLP one (asked by the client: every project gets the same
// page). Only what the site shows; no results, quotes or years until the client supplies them.
export const altoCaseStudy: CaseStudy = {
  slug: "alto-coffee",
  name: "Alto Coffee",
  description:
    "A concept online store Naxified designed and built for Alto Coffee, a Denver roaster of high-grown single origins, that turns altitude into the reason to buy.",
  title: "Rare Coffee,",
  accent: "Clearly Sold.",
  lead: "Alto Coffee is our concept for a Denver roaster of rare, high-grown coffee. We designed and built an online store that makes the altitude the story and the membership the easy next step.",
  facts: [
    { label: "Client", value: "Alto Coffee (Concept)" },
    { label: "Industry", value: "Coffee Store Concept" },
    { label: "Location", value: "Denver, Colorado" },
    { label: "Services", value: "Concept E-commerce Website" },
  ],
  scene: altoSceneFramed,
  sceneAlt: "Alto Coffee homepage design on a desktop screen",
  brief: {
    title: ["Explain A Premium", "Before The Price."],
    text: "A $24 bag has to justify itself to someone who has never heard of the farm. The store had to tell each coffee’s story quickly, show why it costs more and turn a first order into a membership.",
  },
  approach: {
    title: ["Let The Mountain", "Tell The Story."],
    text: "We gave every coffee its height, its farm and its tasting notes, and printed the altitude on the bag itself. The page climbs from the four mountains to how the coffee travels to your door, then to three membership plans with the price per delivery in plain view.",
  },
  decisions: {
    title: "Three Decisions",
    accent: "On The First Screen.",
    lead: "Before anyone scrolls, the Alto homepage names what makes it rare, shows the bag that proves it and gives a reason to trust and buy. Hover a decision to find it on the page.",
    path: ["Alto Coffee", "Homepage", "Desktop"],
    screen: altoHero,
    screenAlt: "The Alto Coffee homepage hero, with three design decisions highlighted",
    screenWidth: 1200,
    viewHeight: 760,
    backdrop: altoHeroBackdrop,
    layers: [
      { name: "Dawn Background", kind: "image", file: "dawn-gradient.jpg", rect: { x: 0, y: 0, w: 1200, h: 760 } },
      { name: "Logo", kind: "image", file: "alto-logo.svg", rect: { x: 47, y: 20, w: 77, h: 30 } },
      { name: "Menu", kind: "shape", rect: { x: 341, y: 15, w: 517, h: 40 } },
      { name: "Search And Account", kind: "shape", rect: { x: 968, y: 16, w: 83, h: 38 } },
      { name: "Cart Button", kind: "shape", rect: { x: 1058, y: 16, w: 96, h: 38 } },
      { name: "Headline", kind: "text", rect: { x: 47, y: 142, w: 565, h: 147 } },
      { name: "Headline, Accent", kind: "text", rect: { x: 47, y: 281, w: 333, h: 162 } },
      { name: "Intro", kind: "text", rect: { x: 47, y: 457, w: 399, h: 72 } },
      { name: "Member Reviews", kind: "text", rect: { x: 47, y: 553, w: 357, h: 36 } },
      { name: "Shop Now Button", kind: "shape", rect: { x: 47, y: 617, w: 168, h: 47 } },
      { name: "Story Button", kind: "shape", rect: { x: 240, y: 617, w: 153, h: 45 } },
      { name: "Coffee Bags", kind: "image", file: "hambela-bags.png", rect: { x: 626, y: 66, w: 533, h: 633 } },
    ],
    marks: [
      {
        decision: 1,
        label: "Headline",
        pin: "ps-tr",
        size: "593 × 332",
        box: { left: "2.75%", top: "16.842%", width: "49.417%", height: "43.684%" },
        crop: { width: "202.361%", left: "-5.565%", top: "-38.554%" },
      },
      {
        decision: 2,
        label: "The Bag",
        pin: "ps-l",
        size: "494 × 586",
        box: { left: "54.25%", top: "16.579%", width: "41.167%", height: "77.105%" },
        crop: { width: "242.915%", left: "-131.781%", top: "-21.502%" },
      },
      {
        decision: 3,
        label: "Reviews And Shop",
        pin: "ps-t",
        size: "385 × 138",
        box: { left: "2.75%", top: "70.921%", width: "32.083%", height: "18.158%" },
        crop: { width: "311.688%", left: "-8.571%", top: "-390.58%" },
      },
    ],
    items: [
      {
        where: "The Headline",
        title: "The Height Is The Hook",
        text: "“Rare Coffee From Above the Clouds” turns gold on its last words, and the line beneath it explains why: farms above 1,800 meters, where cold nights build a sweeter cherry.",
      },
      {
        where: "The Coffee Bags",
        title: "The Bag Carries The Proof",
        text: "The Hambela bag fills the right of the screen with “2,300 m” printed large over a contour map, so the altitude is something a visitor sees, not only reads.",
      },
      {
        where: "The Reviews And Buttons",
        title: "Trust, Then Shop",
        text: "“4.9 out of 5 from 1,200+ member reviews” sits right above “Shop Now”, with “Watch the Story” beside it for visitors who want to know the farms first.",
      },
    ],
  },
  fullPage: { screen: altoPage, screenAlt: "Full Alto Coffee homepage" },
  result: {
    title: ["A Store That", "Earns The Premium."],
    text: "The new store gives Alto a first screen that explains its price, a story that climbs from farm to door and a membership that is easy to choose.",
    scene: altoSceneIso,
    sceneAlt: "Alto Coffee pages shown in a perspective layout",
  },
  next: {
    slug: "tempo-cold-brew",
    name: "Tempo Cold Brew",
    line: "Slow Coffee, Fast Checkout.",
    text: "A bold, can-first store where every flavour carries a tempo for its caffeine, and the bestseller box adds in one tap.",
  },
};
