import type { CaseStudy } from "@/content/projects/caseStudies";
import whitcombHero from "@/assets/case-studies/whitcomb/hero.webp";
import whitcombHeroBackdrop from "@/assets/case-studies/whitcomb/hero-backdrop.webp";
import whitcombSceneFramed from "@/assets/case-studies/whitcomb/scene-framed.webp";
import whitcombSceneIso from "@/assets/case-studies/whitcomb/scene-iso.webp";
import whitcombPage from "@/assets/projects/whitcomb.webp";

// The Whitcomb Pools & Spas case study: a concept design for a fictional brand (from the client's design canvas, asked by the
// client: every design is its own project). The page says so; names, people, reviews and numbers are sample content.
export const whitcombCaseStudy: CaseStudy = {
  slug: "whitcomb-pools-and-spas",
  name: "Whitcomb Pools & Spas",
  description: "A concept homepage Naxified designed for Whitcomb Pools & Spas, a fictional family gunite pool builder in New England, built on its own crews.",
  title: "A New England Builder",
  accent: "That Feels Built To Last.",
  lead: "Whitcomb Pools & Spas is a fictional family gunite pool builder in Andover, Massachusetts, made up for this concept. We designed a homepage that sells the crews and the history behind every shell.",
  facts: [
    { label: "Client", value: "Whitcomb Pools & Spas (Fictional)" },
    { label: "Industry", value: "Pool Builder Concept" },
    { label: "Location", value: "Andover, Massachusetts" },
    { label: "Services", value: "Concept Website Design" },
  ],
  scene: whitcombSceneFramed,
  sceneAlt: "Whitcomb Pools & Spas concept homepage design on a desktop screen",
  brief: {
    title: ["Prove The Shell", "Will Outlast Winter."],
    text: "In New England, buyers worry about frost and about who really builds the pool. The page had to answer both before a visitor goes looking.",
  },
  approach: {
    title: ["Show The People", "Behind The Pour."],
    text: "We set a classic serif headline about the crews over a finished pool, then put the proof in a strip at the fold: the people, the memberships and the family that still runs the company.",
  },
  decisions: {
    title: "Three Decisions",
    accent: "On The First Screen.",
    lead: "Before anyone scrolls, the Whitcomb homepage says who builds the pool, offers a site visit and lays out its proof in one strip. Hover a decision to find it on the page.",
    path: ["Whitcomb Pools & Spas", "Homepage", "Desktop"],
    screen: whitcombHero,
    screenAlt: "The Whitcomb Pools & Spas homepage hero, with three design decisions highlighted",
    screenWidth: 1200,
    viewHeight: 800,
    backdrop: whitcombHeroBackdrop,
    layers: [
      { name: "Background Photo", kind: "image", file: "whitcomb-hero.jpg", rect: { x: 0, y: 0, w: 1200, h: 800 } },
      { name: "Logo", kind: "image", file: "whitcomb-logo.svg", rect: { x: 53, y: 19, w: 173, h: 26 } },
      { name: "Menu", kind: "text", rect: { x: 356, y: 17, w: 417, h: 30 } },
      { name: "Phone", kind: "text", rect: { x: 841, y: 17, w: 127, h: 30 } },
      { name: "Book A Site Visit Button", kind: "shape", rect: { x: 988, y: 12, w: 159, h: 40 } },
      { name: "Eyebrow", kind: "text", rect: { x: 900, y: 100, w: 263, h: 32 } },
      { name: "Eyebrow", kind: "text", rect: { x: 67, y: 220, w: 1067, h: 22 } },
      { name: "Headline", kind: "text", rect: { x: 67, y: 265, w: 750, h: 150 } },
      { name: "Intro", kind: "text", rect: { x: 67, y: 438, w: 450, h: 68 } },
      { name: "Site Visit", kind: "shape", rect: { x: 57, y: 527, w: 463, h: 60 } },
      { name: "Proof Strip", kind: "shape", rect: { x: 53, y: 647, w: 1093, h: 150 } },
      { name: "Photo", kind: "image", file: "whitcomb-photo.jpg", rect: { x: 63, y: 657, w: 134, h: 143 } },
      { name: "Text", kind: "text", rect: { x: 812, y: 784, w: 250, h: 16 } },
    ],
    marks: [
      {
        decision: 1,
        label: "Headline",
        pin: "ps-tr",
        size: "770 × 307",
        box: { left: "4.75%", top: "26.25%", width: "64.167%", height: "38.375%" },
        crop: { width: "155.844%", left: "-7.403%", top: "-68.404%" },
      },
      {
        decision: 2,
        label: "Site Visit",
        pin: "ps-t",
        size: "463 × 60",
        box: { left: "4.75%", top: "65.875%", width: "38.583%", height: "7.5%" },
        crop: { width: "259.179%", left: "-12.311%", top: "-878.333%" },
      },
      {
        decision: 3,
        label: "Proof Strip",
        pin: "ps-t",
        size: "1093 × 150",
        box: { left: "4.417%", top: "80.875%", width: "91.083%", height: "18.75%" },
        crop: { width: "109.79%", left: "-4.849%", top: "-431.333%" },
      },
    ],
    items: [
      {
        where: "The Headline",
        title: "Our Own Crews, In Italics",
        text: "“Gunite Pools, Built By Our Own Crews” sets the promise in a classic serif, with a line beneath it: designed, dug, steeled and sprayed by Whitcomb people, never subcontractors.",
      },
      {
        where: "The Site Visit",
        title: "One Ask, One Rating",
        text: "“Book a Site Visit” sits beside 4.9 stars from 437 reviews, and the same button waits in the header on every page.",
      },
      {
        where: "The Proof Strip",
        title: "The Proof At The Fold",
        text: "Three cards close the first screen: the in-house crews, the trade memberships and the family history since the company was founded in Andover.",
      },
    ],
  },
  fullPage: { screen: whitcombPage, screenAlt: "Full Whitcomb Pools & Spas concept homepage" },
  result: {
    title: ["A Builder That", "Looks Like Its Pools."],
    text: "The concept gives a family builder a calm, established first screen where every claim has a card behind it.",
    scene: whitcombSceneIso,
    sceneAlt: "Whitcomb Pools & Spas concept pages shown in a perspective layout",
  },
  next: {
    slug: "langford-pools",
    name: "Langford Pools",
    line: "Styled Like A Magazine.",
    text: "The name fills the top of the photo like a magazine cover, and a featured project card shows the work before the scroll.",
  },
};
