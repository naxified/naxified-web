import type { CaseStudy } from "@/content/projects/caseStudies";
import thayerHero from "@/assets/case-studies/thayer/hero.webp";
import thayerHeroBackdrop from "@/assets/case-studies/thayer/hero-backdrop.webp";
import thayerSceneFramed from "@/assets/case-studies/thayer/scene-framed.webp";
import thayerSceneIso from "@/assets/case-studies/thayer/scene-iso.webp";
import thayerPage from "@/assets/projects/thayer.webp";

// The Thayer Gunite Pools case study: a concept design for a fictional brand (from the client's design canvas, asked by the
// client: every design is its own project). The page says so; names, people, reviews and numbers are sample content.
export const thayerCaseStudy: CaseStudy = {
  slug: "thayer-gunite-pools",
  name: "Thayer Gunite Pools",
  description:
    "A concept homepage Naxified designed for Thayer Gunite Pools, a fictional Massachusetts builder, built around winters and a live count of spring slots.",
  title: "A Pool Builder",
  accent: "Made For New England.",
  lead: "Thayer Gunite Pools is a fictional gunite pool builder in Massachusetts, made up for this concept. We designed a homepage that speaks to the local climate and gives buyers a reason to book before spring fills up.",
  facts: [
    { label: "Client", value: "Thayer Gunite Pools (Fictional)" },
    { label: "Industry", value: "Pool Builder Concept" },
    { label: "Location", value: "Massachusetts" },
    { label: "Services", value: "Concept Website Design" },
  ],
  scene: thayerSceneFramed,
  sceneAlt: "Thayer Gunite Pools concept homepage design on a desktop screen",
  brief: {
    title: ["Make Winter", "The Selling Point."],
    text: "Northern buyers worry that a pool will crack in the frost, and they put off booking until it is too late for summer. The page had to answer the worry and create a little urgency.",
  },
  approach: {
    title: ["Name The Weather,", "Count The Slots."],
    text: "We wrote the headline about winters and backed it with “gunite only” and the family history, then added a card that counts the spring dig slots already taken.",
  },
  decisions: {
    title: "Three Decisions",
    accent: "On The First Screen.",
    lead: "Before anyone scrolls, the Thayer homepage names the weather, asks for a site visit and shows how fast spring is filling. Hover a decision to find it on the page.",
    path: ["Thayer Gunite Pools", "Homepage", "Desktop"],
    screen: thayerHero,
    screenAlt: "The Thayer Gunite Pools homepage hero, with three design decisions highlighted",
    screenWidth: 1200,
    viewHeight: 800,
    backdrop: thayerHeroBackdrop,
    layers: [
      { name: "Background Photo", kind: "image", file: "thayer-hero.jpg", rect: { x: 0, y: 0, w: 1200, h: 800 } },
      { name: "Logo", kind: "image", file: "thayer-logo.svg", rect: { x: 33, y: 25, w: 143, h: 23 } },
      { name: "Menu", kind: "text", rect: { x: 297, y: 18, w: 473, h: 36 } },
      { name: "Phone", kind: "text", rect: { x: 890, y: 27, w: 104, h: 19 } },
      { name: "Book A Site Visit Button", kind: "shape", rect: { x: 1012, y: 16, w: 154, h: 42 } },
      { name: "Headline", kind: "text", rect: { x: 105, y: 262, w: 989, h: 190 } },
      { name: "Intro", kind: "text", rect: { x: 383, y: 477, w: 433, h: 47 } },
      { name: "Site Visit", kind: "shape", rect: { x: 440, y: 542, w: 320, h: 65 } },
      { name: "Spring Slots", kind: "shape", rect: { x: 27, y: 676, w: 295, h: 121 } },
    ],
    marks: [
      {
        decision: 1,
        label: "Headline",
        pin: "ps-tr",
        size: "1009 × 282",
        box: { left: "7.917%", top: "31.5%", width: "84.083%", height: "35.25%" },
        crop: { width: "118.93%", left: "-9.415%", top: "-89.362%" },
      },
      {
        decision: 2,
        label: "Site Visit",
        pin: "ps-t",
        size: "320 × 65",
        box: { left: "36.667%", top: "67.75%", width: "26.667%", height: "8.125%" },
        crop: { width: "375%", left: "-137.5%", top: "-833.846%" },
      },
      {
        decision: 3,
        label: "Spring Slots",
        pin: "ps-t",
        size: "295 × 121",
        box: { left: "2.25%", top: "84.5%", width: "24.583%", height: "15.125%" },
        crop: { width: "406.78%", left: "-9.153%", top: "-558.678%" },
      },
    ],
    items: [
      {
        where: "The Headline",
        title: "Built For The Weather",
        text: "“Pools Built For New England Winters.” is centred over the yard, with “New England Winters.” in Thayer violet and a line about gunite, their own crews and 1975 beneath it.",
      },
      {
        where: "The Buttons",
        title: "A Visit, Then The Pools",
        text: "“Book A Site Visit” leads and “See Our Pools” follows, and the same visit button sits in the header.",
      },
      {
        where: "The Slots Card",
        title: "Urgency You Can Count",
        text: "A card in the corner shows spring digs filling, 31 of 45 slots taken, so booking now has a reason.",
      },
    ],
  },
  fullPage: { screen: thayerPage, screenAlt: "Full Thayer Gunite Pools concept homepage" },
  result: {
    title: ["A Local Builder", "With A Clock On It."],
    text: "The concept answers the climate worry and gives buyers an honest reason to book a visit this season.",
    scene: thayerSceneIso,
    sceneAlt: "Thayer Gunite Pools concept pages shown in a perspective layout",
  },
  next: {
    slug: "tolliver-pools",
    name: "Tolliver Pools",
    line: "Sold On Trust First.",
    text: "The rating leads the hero, the headline names Texas summers and a showroom card invites buyers to touch real tile.",
  },
};
