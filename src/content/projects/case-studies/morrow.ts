import type { CaseStudy } from "@/content/projects/caseStudies";
import morrowHero from "@/assets/case-studies/morrow/hero.webp";
import morrowHeroBackdrop from "@/assets/case-studies/morrow/hero-backdrop.webp";
import morrowSceneFramed from "@/assets/case-studies/morrow/scene-framed.webp";
import morrowSceneIso from "@/assets/case-studies/morrow/scene-iso.webp";
import morrowPage from "@/assets/projects/morrow.webp";

// The Morrow Coffee Roasters case study, in the shape of the GPA LLP one (asked by the client: every project gets
// the same page). Only what the site shows; no results, quotes or years until the client supplies them.
export const morrowCaseStudy: CaseStudy = {
  slug: "morrow-coffee-roasters",
  name: "Morrow Coffee Roasters",
  description:
    "A concept online store Naxified designed and built for Morrow Coffee Roasters, a small-batch roaster in Portland, that sells freshness from the first screen.",
  title: "Selling Fresh Coffee",
  accent: "From The First Screen.",
  lead: "Morrow Coffee Roasters is our concept for a Portland roaster that roasts small batches every Tuesday and ships them the same week. We designed and built an online store that makes freshness the reason to buy and keeps a bag one click away.",
  facts: [
    { label: "Client", value: "Morrow Coffee Roasters (Concept)" },
    { label: "Industry", value: "Coffee Store Concept" },
    { label: "Location", value: "Portland, Oregon" },
    { label: "Services", value: "Concept E-commerce Website" },
  ],
  scene: morrowSceneFramed,
  sceneAlt: "Morrow Coffee Roasters homepage design on a desktop screen",
  brief: {
    title: ["Beat The Bag", "On The Shelf."],
    text: "Supermarket coffee is cheaper and one aisle away. The store had to show why a fresh roast is worth ordering online, help a first-time buyer pick a bag and make checkout feel safe.",
  },
  approach: {
    title: ["Make Freshness", "Something You See."],
    text: "We built the homepage around the roast date: a chart of days from roast to cup, a Tuesday-to-Friday roasting timeline and a promise to replace any bag you don’t love. The house blend, the shop and a coffee finder sit between them, so there is always a next step.",
  },
  decisions: {
    title: "Three Decisions",
    accent: "On The First Screen.",
    lead: "Before anyone scrolls, the Morrow homepage makes its promise, offers two ways into the shop and puts a bag on sale. Hover a decision to find it on the page.",
    path: ["Morrow Coffee Roasters", "Homepage", "Desktop"],
    screen: morrowHero,
    screenAlt: "The Morrow Coffee Roasters homepage hero, with three design decisions highlighted",
    screenWidth: 1200,
    viewHeight: 782,
    backdrop: morrowHeroBackdrop,
    layers: [
      { name: "Background Video", kind: "image", file: "roast-loop.mp4", rect: { x: 0, y: 0, w: 1200, h: 782 } },
      { name: "Announcement Bar", kind: "text", rect: { x: 47, y: 4, w: 1107, h: 23 } },
      { name: "Header Bar", kind: "shape", rect: { x: 47, y: 32, w: 1107, h: 57 } },
      { name: "Logo", kind: "image", file: "morrow-logo.svg", rect: { x: 68, y: 47, w: 153, h: 26 } },
      { name: "Menu", kind: "text", rect: { x: 462, y: 43, w: 289, h: 35 } },
      { name: "Search, Account And Cart", kind: "shape", rect: { x: 875, y: 42, w: 157, h: 37 } },
      { name: "Shop Coffee Button", kind: "shape", rect: { x: 1040, y: 40, w: 105, h: 40 } },
      { name: "Headline", kind: "text", rect: { x: 47, y: 225, w: 512, h: 86 } },
      { name: "Headline, Line 2", kind: "text", rect: { x: 47, y: 312, w: 561, h: 95 } },
      { name: "Intro", kind: "text", rect: { x: 47, y: 420, w: 403, h: 70 } },
      { name: "Shop Button", kind: "shape", rect: { x: 47, y: 518, w: 143, h: 43 } },
      { name: "Finder Button", kind: "shape", rect: { x: 199, y: 518, w: 139, h: 43 } },
      { name: "Product Card", kind: "shape", rect: { x: 620, y: 648, w: 533, h: 110 } },
      { name: "Cup Photo", kind: "image", file: "daybreak-cup.png", rect: { x: 627, y: 588, w: 250, h: 157 } },
      { name: "Proof Row", kind: "text", rect: { x: 47, y: 695, w: 529, h: 47 } },
    ],
    marks: [
      {
        decision: 1,
        label: "Headline",
        pin: "ps-tr",
        size: "589 × 201",
        box: { left: "2.75%", top: "26.982%", width: "49.083%", height: "25.703%" },
        crop: { width: "203.735%", left: "-5.603%", top: "-104.975%" },
      },
      {
        decision: 2,
        label: "Shop Or Find",
        pin: "ps-t",
        size: "320 × 71",
        box: { left: "2.75%", top: "64.45%", width: "26.667%", height: "9.079%" },
        crop: { width: "375%", left: "-10.313%", top: "-709.859%" },
      },
      {
        decision: 2,
        pin: "ps-l",
        size: "133 × 68",
        box: { left: "85.5%", top: "3.325%", width: "11.083%", height: "8.696%" },
        crop: { width: "902.256%", left: "-771.429%", top: "-38.235%" },
      },
      {
        decision: 3,
        label: "Product Card",
        pin: "ps-t",
        size: "561 × 138",
        box: { left: "50.5%", top: "81.074%", width: "46.75%", height: "17.647%" },
        crop: { width: "213.904%", left: "-108.021%", top: "-459.42%" },
      },
    ],
    items: [
      {
        where: "The Headline",
        title: "The Promise, In Five Words",
        text: "“Coffee worth waking up for.” sits over slow footage of roasted beans, with “waking” warmed to the colour of a fresh roast and a short line about Portland, Tuesdays and “nothing stale” beneath it.",
      },
      {
        where: "The Shop Buttons",
        title: "Two Ways Into The Shop",
        text: "“Shop coffee” is for buyers who know what they like, and “Find your coffee” opens a short finder for everyone else. The same “Shop coffee” button waits in the header on every page.",
      },
      {
        where: "The Product Card",
        title: "A Bag You Can Buy Now",
        text: "The house blend, “Daybreak”, sits on the first screen with its tasting notes, its price of $18 and a “Shop” link, so a visitor can buy before they ever scroll.",
      },
    ],
  },
  fullPage: { screen: morrowPage, screenAlt: "Full Morrow Coffee Roasters homepage" },
  result: {
    title: ["A Store That", "Sells The Roast Date."],
    text: "The new store gives Morrow a warm first impression, a clear reason to buy fresh and a bag within one click on every screen.",
    scene: morrowSceneIso,
    sceneAlt: "Morrow Coffee Roasters pages shown in a perspective layout",
  },
  next: {
    slug: "alto-coffee",
    name: "Alto Coffee",
    line: "Rare Coffee, Clearly Sold.",
    text: "The altitude is the story. Every bag names its farm and height, and the hero puts the rarest lot right beside the headline.",
  },
};
