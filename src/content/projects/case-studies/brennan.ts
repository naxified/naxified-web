import type { CaseStudy } from "@/content/projects/caseStudies";
import brennanHero from "@/assets/case-studies/brennan/hero.webp";
import brennanHeroBackdrop from "@/assets/case-studies/brennan/hero-backdrop.webp";
import brennanSceneFramed from "@/assets/case-studies/brennan/scene-framed.webp";
import brennanSceneIso from "@/assets/case-studies/brennan/scene-iso.webp";
import brennanPage from "@/assets/projects/brennan.webp";

// The Brennan Physical Therapy case study: a concept design for a fictional brand (from the client's design canvas, asked by the
// client: every design is its own project). The page says so; names, people, reviews and numbers are sample content.
export const brennanCaseStudy: CaseStudy = {
  slug: "brennan-physical-therapy",
  name: "Brennan Physical Therapy",
  description:
    "A concept homepage Naxified designed for Brennan Physical Therapy, a fictional sports PT clinic in Jacksonville, built around getting back to sport.",
  title: "Sports Physical Therapy",
  accent: "Built Around The Comeback.",
  lead: "Brennan Physical Therapy is a fictional sports and orthopedic physical therapy clinic in Jacksonville, Florida, made up for this concept. We designed a homepage that speaks to athletes and shows progress like a training plan.",
  facts: [
    { label: "Client", value: "Brennan Physical Therapy (Fictional)" },
    { label: "Industry", value: "Physical Therapy Concept" },
    { label: "Location", value: "Jacksonville, Florida" },
    { label: "Services", value: "Concept Website Design" },
  ],
  scene: brennanSceneFramed,
  sceneAlt: "Brennan Physical Therapy concept homepage design on a desktop screen",
  brief: {
    title: ["Speak To", "Athletes."],
    text: "Injured athletes want to know when they will play again and who will get them there. The page had to feel like training, not a doctor’s office.",
  },
  approach: {
    title: ["Show Progress", "Like A Coach."],
    text: "We wrote a bold two-line headline, put a strength chart from week 1 to 16 beside a training photo and promised the same Doctor of PT from day one to cleared.",
  },
  decisions: {
    title: "Three Decisions",
    accent: "On The First Screen.",
    lead: "Before anyone scrolls, the Brennan homepage names the goal, offers an evaluation and shows progress like a coach would. Hover a decision to find it on the page.",
    path: ["Brennan Physical Therapy", "Homepage", "Desktop"],
    screen: brennanHero,
    screenAlt: "The Brennan Physical Therapy homepage hero, with three design decisions highlighted",
    screenWidth: 1200,
    viewHeight: 800,
    backdrop: brennanHeroBackdrop,
    layers: [
      { name: "Background Photo", kind: "image", file: "brennan-hero.jpg", rect: { x: 0, y: 0, w: 1200, h: 800 } },
      { name: "Logo", kind: "image", file: "brennan-logo.svg", rect: { x: 83, y: 25, w: 192, h: 30 } },
      { name: "Menu", kind: "text", rect: { x: 373, y: 32, w: 551, h: 17 } },
      { name: "Book An Evaluation Button", kind: "shape", rect: { x: 948, y: 21, w: 169, h: 38 } },
      { name: "Evaluation", kind: "shape", rect: { x: 832, y: 117, w: 295, h: 155 } },
      { name: "Headline", kind: "text", rect: { x: 83, y: 150, w: 718, h: 172 } },
      { name: "Progress Card", kind: "shape", rect: { x: 857, y: 363, w: 270, h: 433 } },
    ],
    marks: [
      {
        decision: 1,
        label: "Headline",
        pin: "ps-tr",
        size: "738 × 192",
        box: { left: "6.083%", top: "17.5%", width: "61.5%", height: "24%" },
        crop: { width: "162.602%", left: "-9.892%", top: "-72.917%" },
      },
      {
        decision: 2,
        label: "Evaluation",
        pin: "ps-l",
        size: "295 × 155",
        box: { left: "69.333%", top: "14.625%", width: "24.583%", height: "19.375%" },
        crop: { width: "406.78%", left: "-282.034%", top: "-75.484%" },
      },
      {
        decision: 3,
        label: "Progress Card",
        pin: "ps-l",
        size: "270 × 433",
        box: { left: "71.417%", top: "45.375%", width: "22.5%", height: "54.125%" },
        crop: { width: "444.444%", left: "-317.407%", top: "-83.834%" },
      },
    ],
    items: [
      {
        where: "The Headline",
        title: "The Goal, In Four Words",
        text: "“Back To Sport. Built Stronger.” runs in bold type across the top, so an injured athlete knows at once this clinic is about getting back.",
      },
      {
        where: "The Evaluation",
        title: "One Clear Ask",
        text: "A short line about full-hour visits with the same Doctor of Physical Therapy sits beside the headline, with “Book An Evaluation” under it.",
      },
      {
        where: "The Progress Card",
        title: "Progress Like A Training Plan",
        text: "A dark card beside the photo charts quad strength from week 1 to 16, reaching 92% of the other side, and promises one therapist every visit.",
      },
    ],
  },
  fullPage: { screen: brennanPage, screenAlt: "Full Brennan Physical Therapy concept homepage" },
  result: {
    title: ["A Clinic That", "Talks Like A Coach."],
    text: "The concept gives a sports clinic a first screen that reads like a training plan, with one clear way to start.",
    scene: brennanSceneIso,
    sceneAlt: "Brennan Physical Therapy concept pages shown in a perspective layout",
  },
  next: {
    slug: "morrow-coffee-roasters",
    name: "Morrow Coffee Roasters",
    line: "From The First Screen.",
    text: "Freshness is the reason to buy. The roast date leads the story, and the house blend is on sale before the first scroll.",
  },
};
