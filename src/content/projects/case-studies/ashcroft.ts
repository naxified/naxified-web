import type { CaseStudy } from "@/content/projects/caseStudies";
import ashcroftHero from "@/assets/case-studies/ashcroft/hero.webp";
import ashcroftHeroBackdrop from "@/assets/case-studies/ashcroft/hero-backdrop.webp";
import ashcroftSceneFramed from "@/assets/case-studies/ashcroft/scene-framed.webp";
import ashcroftSceneIso from "@/assets/case-studies/ashcroft/scene-iso.webp";
import ashcroftPage from "@/assets/projects/ashcroft.webp";

// The Ashcroft Pools case study: a concept design for a fictional brand (from the client's design canvas, asked by the
// client: every design is its own project). The page says so; names, people, reviews and numbers are sample content.
export const ashcroftCaseStudy: CaseStudy = {
  slug: "ashcroft-pools",
  name: "Ashcroft Pools",
  description:
    "A concept homepage Naxified designed for Ashcroft Pools, a fictional Sun Belt pool builder, built on its long history and a fixed price in writing.",
  title: "A Fixed Price",
  accent: "In Writing, On Screen.",
  lead: "Ashcroft Pools is a fictional pool builder across the Sun Belt, made up for this concept. We designed a homepage that answers the two big worries of pool buyers, how long the builder will be around and what the final price will be.",
  facts: [
    { label: "Client", value: "Ashcroft Pools (Fictional)" },
    { label: "Industry", value: "Pool Builder Concept" },
    { label: "Location", value: "Sun Belt, United States" },
    { label: "Services", value: "Concept Website Design" },
  ],
  scene: ashcroftSceneFramed,
  sceneAlt: "Ashcroft Pools concept homepage design on a desktop screen",
  brief: {
    title: ["Answer The Two", "Big Worries."],
    text: "Pool buyers fear a builder who disappears and a price that grows. The page had to show history and price certainty without a wall of text.",
  },
  approach: {
    title: ["Make The Promise", "A Card."],
    text: "We put the founding year in the headline itself and turned the price promise into a card on the first screen: one price, in writing, after one free design visit, with no change orders.",
  },
  decisions: {
    title: "Three Decisions",
    accent: "On The First Screen.",
    lead: "Before anyone scrolls, the Ashcroft homepage shows its age, asks for the fixed price and makes the promise in writing. Hover a decision to find it on the page.",
    path: ["Ashcroft Pools", "Homepage", "Desktop"],
    screen: ashcroftHero,
    screenAlt: "The Ashcroft Pools homepage hero, with three design decisions highlighted",
    screenWidth: 1200,
    viewHeight: 778,
    backdrop: ashcroftHeroBackdrop,
    layers: [
      { name: "Background Photo", kind: "image", file: "ashcroft-hero.jpg", rect: { x: 0, y: 0, w: 1200, h: 778 } },
      { name: "Logo", kind: "image", file: "ashcroft-logo.svg", rect: { x: 35, y: 44, w: 122, h: 19 } },
      { name: "Menu", kind: "text", rect: { x: 376, y: 37, w: 407, h: 35 } },
      { name: "Phone", kind: "text", rect: { x: 938, y: 45, w: 86, h: 18 } },
      { name: "Get A Price Button", kind: "shape", rect: { x: 1042, y: 35, w: 122, h: 38 } },
      { name: "Headline", kind: "text", rect: { x: 58, y: 434, w: 1083, h: 198 } },
      { name: "Price Promise", kind: "shape", rect: { x: 742, y: 625, w: 433, h: 140 } },
      { name: "Fixed Price", kind: "shape", rect: { x: 48, y: 656, w: 681, h: 87 } },
    ],
    marks: [
      {
        decision: 1,
        label: "Headline",
        pin: "ps-tr",
        size: "767 × 218",
        box: { left: "4%", top: "54.499%", width: "63.917%", height: "28.021%" },
        crop: { width: "156.454%", left: "-6.258%", top: "-194.495%" },
      },
      {
        decision: 2,
        label: "Fixed Price",
        pin: "ps-t",
        size: "681 × 87",
        box: { left: "4%", top: "84.319%", width: "56.75%", height: "11.183%" },
        crop: { width: "176.211%", left: "-7.048%", top: "-754.023%" },
      },
      {
        decision: 3,
        label: "Price Promise",
        pin: "ps-l",
        size: "433 × 140",
        box: { left: "61.833%", top: "80.334%", width: "36.083%", height: "17.995%" },
        crop: { width: "277.136%", left: "-171.363%", top: "-446.429%" },
      },
    ],
    items: [
      {
        where: "The Headline",
        title: "The Year Is The Proof",
        text: "“Pools Built Right Since 1954.” runs across the photo in large type, with “Since 1954.” softened so the year reads as a fact, not a slogan.",
      },
      {
        where: "The Buttons",
        title: "Ask For The Price First",
        text: "“Get My Fixed Price” leads and “See Our Work” follows, beside one line about gunite pools, one fixed price and Ashcroft’s own crews.",
      },
      {
        where: "The Promise Card",
        title: "One Price, In Writing",
        text: "A card and a round badge make the promise concrete: after one free design visit, one price in writing and no change orders.",
      },
    ],
  },
  fullPage: { screen: ashcroftPage, screenAlt: "Full Ashcroft Pools concept homepage" },
  result: {
    title: ["A Builder That", "Answers Before It Asks."],
    text: "The concept puts history and price certainty on the first screen, so a buyer can ask for a quote without fearing the fine print.",
    scene: ashcroftSceneIso,
    sceneAlt: "Ashcroft Pools concept pages shown in a perspective layout",
  },
  next: {
    slug: "thayer-gunite-pools",
    name: "Thayer Gunite Pools",
    line: "Made For New England.",
    text: "A headline about New England winters and a live count of spring dig slots make waiting feel risky.",
  },
};
