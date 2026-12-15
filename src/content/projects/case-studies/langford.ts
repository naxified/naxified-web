import type { CaseStudy } from "@/content/projects/caseStudies";
import langfordHero from "@/assets/case-studies/langford/hero.webp";
import langfordHeroBackdrop from "@/assets/case-studies/langford/hero-backdrop.webp";
import langfordSceneFramed from "@/assets/case-studies/langford/scene-framed.webp";
import langfordSceneIso from "@/assets/case-studies/langford/scene-iso.webp";
import langfordPage from "@/assets/projects/langford.webp";

// The Langford Pools case study: a concept design for a fictional brand (from the client's design canvas, asked by the
// client: every design is its own project). The page says so; names, people, reviews and numbers are sample content.
export const langfordCaseStudy: CaseStudy = {
  slug: "langford-pools",
  name: "Langford Pools",
  description:
    "A concept homepage Naxified designed for Langford Pools, a fictional pool and outdoor living studio in Dallas–Fort Worth, styled like a magazine cover.",
  title: "A Design-Build Studio",
  accent: "Styled Like A Magazine.",
  lead: "Langford Pools is a fictional pool and outdoor living studio in Dallas–Fort Worth, made up for this concept. We designed a homepage that sells the whole backyard as one designed space, the way a magazine would show it.",
  facts: [
    { label: "Client", value: "Langford Pools (Fictional)" },
    { label: "Industry", value: "Pool Builder Concept" },
    { label: "Location", value: "Dallas–Fort Worth, Texas" },
    { label: "Services", value: "Concept Website Design" },
  ],
  scene: langfordSceneFramed,
  sceneAlt: "Langford Pools concept homepage design on a desktop screen",
  brief: {
    title: ["Sell The Room,", "Not Just The Pool."],
    text: "High-end buyers want the pool, kitchen, fire and shade designed together. The page had to feel like a design studio, not a contractor.",
  },
  approach: {
    title: ["Let The Name", "Carry The Cover."],
    text: "We set the Langford name huge across the top of the photo, like a magazine masthead, and kept the selling to one headline, one button and a featured project card.",
  },
  decisions: {
    title: "Three Decisions",
    accent: "On The First Screen.",
    lead: "Before anyone scrolls, the Langford homepage sets its name like a masthead, makes the promise and shows a finished project. Hover a decision to find it on the page.",
    path: ["Langford Pools", "Homepage", "Desktop"],
    screen: langfordHero,
    screenAlt: "The Langford Pools homepage hero, with three design decisions highlighted",
    screenWidth: 1200,
    viewHeight: 753,
    backdrop: langfordHeroBackdrop,
    layers: [
      { name: "Background Photo", kind: "image", file: "langford-hero.jpg", rect: { x: 0, y: 0, w: 1200, h: 753 } },
      { name: "Logo", kind: "image", file: "langford-logo.svg", rect: { x: 47, y: 42, w: 162, h: 28 } },
      { name: "Menu", kind: "text", rect: { x: 323, y: 45, w: 424, h: 19 } },
      { name: "Phone", kind: "text", rect: { x: 862, y: 45, w: 108, h: 19 } },
      { name: "Start Your Project Button", kind: "shape", rect: { x: 992, y: 35, w: 162, h: 40 } },
      { name: "Eyebrow", kind: "text", rect: { x: 1035, y: 120, w: 118, h: 32 } },
      { name: "Headline", kind: "shape", rect: { x: 37, y: 458, w: 517, h: 258 } },
      { name: "Featured Project", kind: "shape", rect: { x: 810, y: 597, w: 353, h: 120 } },
    ],
    marks: [
      {
        decision: 1,
        label: "Masthead",
        pin: "ps-tr",
        size: "640 × 182",
        box: { left: "2.083%", top: "11.554%", width: "53.333%", height: "24.17%" },
        crop: { width: "187.5%", left: "-3.906%", top: "-47.802%" },
      },
      {
        decision: 2,
        label: "Headline",
        pin: "ps-t",
        size: "517 × 258",
        box: { left: "3.083%", top: "60.823%", width: "43.083%", height: "34.263%" },
        crop: { width: "232.108%", left: "-7.157%", top: "-177.519%" },
      },
      {
        decision: 3,
        label: "Featured Project",
        pin: "ps-l",
        size: "353 × 120",
        box: { left: "67.5%", top: "79.283%", width: "29.417%", height: "15.936%" },
        crop: { width: "339.943%", left: "-229.462%", top: "-497.5%" },
      },
    ],
    items: [
      {
        where: "The Masthead",
        title: "The Name Is The Cover",
        text: "The Langford name runs huge across the top of the photo, with “Design-Build Studio, Dallas–Fort Worth” set small beside it, so the page reads like a design magazine.",
      },
      {
        where: "The Headline",
        title: "One Promise, One Button",
        text: "“Pools And Outdoor Rooms, Designed As One” sits low on the photo with “Start Your Project” and a 4.9 rating from 198 reviews under it.",
      },
      {
        where: "The Featured Project",
        title: "The Work Before The Scroll",
        text: "A card for “The Lap-Line Residence” in Preston Hollow sits in the corner, so a finished project is one click away from the first screen.",
      },
    ],
  },
  fullPage: { screen: langfordPage, screenAlt: "Full Langford Pools concept homepage" },
  result: {
    title: ["A Studio That", "Shows Before It Tells."],
    text: "The concept gives a design-build firm an editorial first screen where the work and the name do most of the selling.",
    scene: langfordSceneIso,
    sceneAlt: "Langford Pools concept pages shown in a perspective layout",
  },
  next: {
    slug: "ashcroft-pools",
    name: "Ashcroft Pools",
    line: "In Writing, On Screen.",
    text: "A huge “Since 1954” headline and a written fixed-price promise answer the two worries every pool buyer has.",
  },
};
