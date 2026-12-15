import type { CaseStudy } from "@/content/projects/caseStudies";
import tolliverHero from "@/assets/case-studies/tolliver/hero.webp";
import tolliverHeroBackdrop from "@/assets/case-studies/tolliver/hero-backdrop.webp";
import tolliverSceneFramed from "@/assets/case-studies/tolliver/scene-framed.webp";
import tolliverSceneIso from "@/assets/case-studies/tolliver/scene-iso.webp";
import tolliverPage from "@/assets/projects/tolliver.webp";

// The Tolliver Pools case study: a concept design for a fictional brand (from the client's design canvas, asked by the
// client: every design is its own project). The page says so; names, people, reviews and numbers are sample content.
export const tolliverCaseStudy: CaseStudy = {
  slug: "tolliver-pools",
  name: "Tolliver Pools",
  description:
    "A concept homepage Naxified designed for Tolliver Pools, a fictional North Texas pool builder, with reviews first and a showroom one click away.",
  title: "Texas Backyards",
  accent: "Sold On Trust First.",
  lead: "Tolliver Pools is a fictional pool and outdoor living builder in Plano, Texas, made up for this concept. We designed a homepage that leads with what neighbours say and invites buyers into the showroom.",
  facts: [
    { label: "Client", value: "Tolliver Pools (Fictional)" },
    { label: "Industry", value: "Pool Builder Concept" },
    { label: "Location", value: "Plano, Texas" },
    { label: "Services", value: "Concept Website Design" },
  ],
  scene: tolliverSceneFramed,
  sceneAlt: "Tolliver Pools concept homepage design on a desktop screen",
  brief: {
    title: ["Earn Trust", "In A Crowded Market."],
    text: "North Texas has a pool builder on every corner. The page had to show proof first and give buyers a way to see materials before they commit.",
  },
  approach: {
    title: ["Lead With Reviews,", "End In The Showroom."],
    text: "We put the 1,186-review rating above the headline, kept the promise about Texas summers and clay soil short, and added a showroom card for buyers who want to touch the finishes.",
  },
  decisions: {
    title: "Three Decisions",
    accent: "On The First Screen.",
    lead: "Before anyone scrolls, the Tolliver homepage shows its reviews, makes the promise and opens the showroom door. Hover a decision to find it on the page.",
    path: ["Tolliver Pools", "Homepage", "Desktop"],
    screen: tolliverHero,
    screenAlt: "The Tolliver Pools homepage hero, with three design decisions highlighted",
    screenWidth: 1200,
    viewHeight: 760,
    backdrop: tolliverHeroBackdrop,
    layers: [
      { name: "Background Photo", kind: "image", file: "tolliver-hero.jpg", rect: { x: 0, y: 0, w: 1200, h: 760 } },
      { name: "Logo", kind: "image", file: "tolliver-logo.svg", rect: { x: 33, y: 28, w: 125, h: 21 } },
      { name: "Menu", kind: "text", rect: { x: 290, y: 23, w: 464, h: 29 } },
      { name: "Phone", kind: "text", rect: { x: 886, y: 28, w: 118, h: 19 } },
      { name: "Plan Your Pool Button", kind: "shape", rect: { x: 1021, y: 18, w: 146, h: 40 } },
      { name: "Rating Pill", kind: "shape", rect: { x: 60, y: 350, w: 332, h: 38 } },
      { name: "Headline", kind: "text", rect: { x: 60, y: 410, w: 726, h: 157 } },
      { name: "Plan Your Pool", kind: "shape", rect: { x: 50, y: 578, w: 420, h: 138 } },
      { name: "Showroom", kind: "shape", rect: { x: 853, y: 660, w: 337, h: 100 } },
    ],
    marks: [
      {
        decision: 1,
        label: "Headline",
        pin: "ps-tr",
        size: "750 × 237",
        box: { left: "4.167%", top: "44.737%", width: "62.5%", height: "31.184%" },
        crop: { width: "160%", left: "-6.667%", top: "-143.46%" },
      },
      {
        decision: 2,
        label: "Plan Your Pool",
        pin: "ps-t",
        size: "420 × 138",
        box: { left: "4.167%", top: "76.053%", width: "35%", height: "18.158%" },
        crop: { width: "285.714%", left: "-11.905%", top: "-418.841%" },
      },
      {
        decision: 3,
        label: "Showroom",
        pin: "ps-l",
        size: "337 × 100",
        box: { left: "71.083%", top: "86.842%", width: "28.083%", height: "13.158%" },
        crop: { width: "356.083%", left: "-253.116%", top: "-660%" },
      },
    ],
    items: [
      {
        where: "The Headline",
        title: "Reviews Before The Promise",
        text: "A pill with 4.9 from 1,186 Google and Facebook reviews sits above “Backyards Built For Texas Summers.”, with the second line in Tolliver green.",
      },
      {
        where: "The Buttons",
        title: "Plan First, Browse Second",
        text: "“Plan Your Pool” leads and “See Recent Builds” follows, under a line about drilled piers for North Texas clay.",
      },
      {
        where: "The Showroom Card",
        title: "Touch The Tile",
        text: "A card in the corner invites buyers to the Plano showroom to touch real tile, stone and plaster before they choose.",
      },
    ],
  },
  fullPage: { screen: tolliverPage, screenAlt: "Full Tolliver Pools concept homepage" },
  result: {
    title: ["A Builder Neighbours", "Already Vouch For."],
    text: "The concept gives a busy market a first screen led by proof, with a real place to visit when buyers are ready.",
    scene: tolliverSceneIso,
    sceneAlt: "Tolliver Pools concept pages shown in a perspective layout",
  },
  next: {
    slug: "hartwell-counseling-group",
    name: "Hartwell Counseling Group",
    line: "Feel Easy To Start.",
    text: "A calm headline about one honest talk, a free call and a list of who they help, right on the first screen.",
  },
};
