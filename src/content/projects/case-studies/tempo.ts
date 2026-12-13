import type { CaseStudy } from "@/content/projects/caseStudies";
import tempoHero from "@/assets/case-studies/tempo/hero.webp";
import tempoHeroBackdrop from "@/assets/case-studies/tempo/hero-backdrop.webp";
import tempoSceneFramed from "@/assets/case-studies/tempo/scene-framed.webp";
import tempoSceneIso from "@/assets/case-studies/tempo/scene-iso.webp";
import tempoPage from "@/assets/projects/tempo.webp";

// The Tempo Cold Brew case study, in the shape of the GPA LLP one (asked by the client: every project gets the same
// page). Only what the site shows; no results, quotes or years until the client supplies them.
export const tempoCaseStudy: CaseStudy = {
  slug: "tempo-cold-brew",
  name: "Tempo Cold Brew",
  description:
    "How Naxified designed and built an online store for Tempo Cold Brew, an Austin cold brew brand, where every can is named for its caffeine and a box adds in one tap.",
  title: "Slow Coffee,",
  accent: "Fast Checkout.",
  lead: "Tempo Cold Brew steeps arabica in cold water for 18 hours and cans it the same day in Austin, Texas. We designed and built a bold online store that helps a shopper pick a can by caffeine and fill the fridge in a few taps.",
  facts: [
    { label: "Client", value: "Tempo Cold Brew" },
    { label: "Industry", value: "Cold Brew E-commerce" },
    { label: "Location", value: "Austin, Texas" },
    { label: "Services", value: "E-commerce Website" },
  ],
  scene: tempoSceneFramed,
  sceneAlt: "Tempo Cold Brew homepage design on a desktop screen",
  brief: {
    title: ["Six Cans,", "One Easy Choice."],
    text: "Six flavours at three strengths can stall a shopper. The store had to make the caffeine easy to compare, show why cold brew tastes smoother and get a box into the cart before the visitor drifts away.",
  },
  approach: {
    title: ["Name Every Can", "For Its Pace."],
    text: "We gave each can a tempo from sheet music, Andante, Allegro or Presto, so its caffeine reads at a glance. A steep timer counts the 18 hours, a picker asks how fast your day is, and a Fridge Club box builder ends the page with the subscription saving in view.",
  },
  decisions: {
    title: "Three Decisions",
    accent: "On The First Screen.",
    lead: "Before anyone scrolls, the Tempo homepage says what it is in five words, offers two ways to buy and puts a bestseller box one tap away. Hover a decision to find it on the page.",
    path: ["Tempo Cold Brew", "Homepage", "Desktop"],
    screen: tempoHero,
    screenAlt: "The Tempo Cold Brew homepage hero, with three design decisions highlighted",
    screenWidth: 1200,
    viewHeight: 790,
    backdrop: tempoHeroBackdrop,
    layers: [
      { name: "Red Stage", kind: "image", file: "stage-glow.jpg", rect: { x: 0, y: 0, w: 1200, h: 790 } },
      { name: "Announcement Bar", kind: "text", rect: { x: 0, y: 0, w: 1200, h: 30 } },
      { name: "Menu", kind: "text", rect: { x: 47, y: 30, w: 397, h: 63 } },
      { name: "Logo", kind: "image", file: "tempo-logo.svg", rect: { x: 532, y: 44, w: 135, h: 35 } },
      { name: "Search And Account", kind: "shape", rect: { x: 971, y: 43, w: 75, h: 37 } },
      { name: "Cart Button", kind: "shape", rect: { x: 1056, y: 43, w: 98, h: 37 } },
      { name: "Cans", kind: "image", file: "cans-black-cacao.png", rect: { x: 444, y: 256, w: 756, h: 497 } },
      { name: "Headline", kind: "text", rect: { x: 47, y: 243, w: 375, h: 162 } },
      { name: "Intro", kind: "text", rect: { x: 47, y: 405, w: 376, h: 68 } },
      { name: "Shop Button", kind: "shape", rect: { x: 47, y: 499, w: 160, h: 45 } },
      { name: "Build Box Button", kind: "shape", rect: { x: 217, y: 499, w: 130, h: 45 } },
      { name: "Reviews", kind: "text", rect: { x: 47, y: 571, w: 329, h: 43 } },
      { name: "Promises", kind: "text", rect: { x: 47, y: 745, w: 467, h: 18 } },
      { name: "Bestseller Duo Card", kind: "shape", rect: { x: 791, y: 728, w: 363, h: 52 } },
    ],
    marks: [
      {
        decision: 1,
        label: "Headline",
        pin: "ps-tr",
        size: "403 × 190",
        box: { left: "2.75%", top: "28.987%", width: "33.583%", height: "24.051%" },
        crop: { width: "297.767%", left: "-8.189%", top: "-120.526%" },
      },
      {
        decision: 2,
        label: "Shop Or Build",
        pin: "ps-t",
        size: "328 × 73",
        box: { left: "2.75%", top: "61.392%", width: "27.333%", height: "9.241%" },
        crop: { width: "365.854%", left: "-10.061%", top: "-664.384%" },
      },
      {
        decision: 3,
        label: "Add In One Tap",
        pin: "ps-t",
        size: "391 × 76",
        box: { left: "64.75%", top: "90.38%", width: "32.583%", height: "9.62%" },
        crop: { width: "306.905%", left: "-198.721%", top: "-939.474%" },
      },
    ],
    items: [
      {
        where: "The Headline",
        title: "The Brand In Five Words",
        text: "“Slow coffee for fast days.” in tall condensed type, with “fast days” lit in lime, says both what the drink is and who it is for, beside two cans splashing on a red stage.",
      },
      {
        where: "The Buttons",
        title: "Shop Now Or Build A Box",
        text: "“Shop the lineup” is for shoppers ready to pick, and “Build your box” lets them mix their own case. The review score of 4.8 out of 5 sits right under both.",
      },
      {
        where: "The Bestseller Card",
        title: "A Box In One Tap",
        text: "A floating card offers the “Bestseller duo”, six Black and six Cacao Oat, with “Add duo · $39” on a single button, so a visitor can buy from the first screen.",
      },
    ],
  },
  fullPage: { screen: tempoPage, screenAlt: "Full Tempo Cold Brew homepage" },
  result: {
    title: ["A Store That", "Moves At Your Pace."],
    text: "The new store gives Tempo a loud, memorable first screen, a simple way to choose by caffeine and a box that is always one tap from the cart.",
    scene: tempoSceneIso,
    sceneAlt: "Tempo Cold Brew pages shown in a perspective layout",
  },
  next: {
    slug: "gpa-llp",
    name: "GPA LLP",
    line: "Easy To Choose.",
    text: "Serif italics soften a numbers business, and a real client review sits right beside “Book a consultation”, where doubt shows up.",
  },
};
