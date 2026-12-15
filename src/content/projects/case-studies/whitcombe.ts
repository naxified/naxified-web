import type { CaseStudy } from "@/content/projects/caseStudies";
import whitcombeHero from "@/assets/case-studies/whitcombe/hero.webp";
import whitcombeHeroBackdrop from "@/assets/case-studies/whitcombe/hero-backdrop.webp";
import whitcombeSceneFramed from "@/assets/case-studies/whitcombe/scene-framed.webp";
import whitcombeSceneIso from "@/assets/case-studies/whitcombe/scene-iso.webp";
import whitcombePage from "@/assets/projects/whitcombe.webp";

// The Whitcombe Massage Clinic case study: a concept design for a fictional brand (from the client's design canvas, asked by the
// client: every design is its own project). The page says so; names, people, reviews and numbers are sample content.
export const whitcombeCaseStudy: CaseStudy = {
  slug: "whitcombe-massage-clinic",
  name: "Whitcombe Massage Clinic",
  description:
    "A concept homepage Naxified designed for Whitcombe Massage Clinic, a fictional massage therapy clinic in Niagara Falls, built around direct billing.",
  title: "Massage Therapy",
  accent: "With The Billing Solved.",
  lead: "Whitcombe Massage Clinic is a fictional registered massage therapy clinic in Niagara Falls, Ontario, made up for this concept. We designed a homepage that answers the insurance question first and shows the next opening.",
  facts: [
    { label: "Client", value: "Whitcombe Massage Clinic (Fictional)" },
    { label: "Industry", value: "Massage Therapy Concept" },
    { label: "Location", value: "Niagara Falls, Ontario" },
    { label: "Services", value: "Concept Website Design" },
  ],
  scene: whitcombeSceneFramed,
  sceneAlt: "Whitcombe Massage Clinic concept homepage design on a desktop screen",
  brief: {
    title: ["Answer The", "Insurance Question."],
    text: "Most clients book massage therapy through their benefits plan. The page had to say at once that billing is handled and show when they can come in.",
  },
  approach: {
    title: ["Bill Direct,", "Book Today."],
    text: "We wrote “Billed Direct” into the headline, added a card with today’s next opening and lengths, and lined up the insurers under the hero.",
  },
  decisions: {
    title: "Three Decisions",
    accent: "On The First Screen.",
    lead: "Before anyone scrolls, the Whitcombe homepage promises direct billing, shows the next opening and names the insurers. Hover a decision to find it on the page.",
    path: ["Whitcombe Massage Clinic", "Homepage", "Desktop"],
    screen: whitcombeHero,
    screenAlt: "The Whitcombe Massage Clinic homepage hero, with three design decisions highlighted",
    screenWidth: 1200,
    viewHeight: 697,
    backdrop: whitcombeHeroBackdrop,
    layers: [
      { name: "Background Photo", kind: "image", file: "whitcombe-hero.jpg", rect: { x: 0, y: 0, w: 1200, h: 697 } },
      { name: "Logo", kind: "image", file: "whitcombe-logo.svg", rect: { x: 83, y: 39, w: 104, h: 25 } },
      { name: "Menu", kind: "text", rect: { x: 361, y: 44, w: 362, h: 15 } },
      { name: "Phone", kind: "text", rect: { x: 898, y: 44, w: 78, h: 15 } },
      { name: "Book Online Button", kind: "shape", rect: { x: 993, y: 33, w: 123, h: 37 } },
      { name: "Eyebrow", kind: "text", rect: { x: 83, y: 360, w: 232, h: 25 } },
      { name: "Headline", kind: "text", rect: { x: 83, y: 403, w: 588, h: 129 } },
      { name: "Next Opening", kind: "shape", rect: { x: 865, y: 485, w: 262, h: 185 } },
      { name: "Intro", kind: "text", rect: { x: 83, y: 552, w: 350, h: 42 } },
      { name: "Book A Treatment Button", kind: "shape", rect: { x: 83, y: 620, w: 168, h: 40 } },
    ],
    marks: [
      {
        decision: 1,
        label: "Headline",
        pin: "ps-tr",
        size: "608 × 255",
        box: { left: "6.083%", top: "50.215%", width: "50.667%", height: "36.585%" },
        crop: { width: "197.368%", left: "-12.007%", top: "-137.255%" },
      },
      {
        decision: 2,
        label: "Next Opening",
        pin: "ps-l",
        size: "262 × 185",
        box: { left: "72.083%", top: "69.584%", width: "21.833%", height: "26.542%" },
        crop: { width: "458.015%", left: "-330.153%", top: "-262.162%" },
      },
      {
        decision: 3,
        label: "Insurers",
        pin: "ps-t",
        size: "1053 × -21",
        box: { left: "6.083%", top: "103.013%", width: "87.75%", height: "-3.013%" },
        crop: { width: "113.96%", left: "-6.933%", top: "3419.048%" },
      },
    ],
    items: [
      {
        where: "The Headline",
        title: "The Billing In The Headline",
        text: "“Registered Massage, Billed Direct” answers the first question, with a line beneath it: assessment first, then hands-on care, and the claim sent before you leave.",
      },
      {
        where: "The Opening Card",
        title: "Today, Not Someday",
        text: "A card shows the next opening, today at 4:30 PM, with 30, 60 and 90 minute lengths and a button to book 60 minutes for $115.",
      },
      {
        where: "The Insurer Row",
        title: "Your Plan, By Name",
        text: "Sun Life, Manulife, Canada Life, Green Shield, Blue Cross, Desjardins and Beneva sit in a row under the hero, under “Direct billing to most plans”.",
      },
    ],
  },
  fullPage: { screen: whitcombePage, screenAlt: "Full Whitcombe Massage Clinic concept homepage" },
  result: {
    title: ["A Clinic That", "Removes The Paperwork."],
    text: "The concept takes the insurance worry off the table and puts a bookable time on the first screen.",
    scene: whitcombeSceneIso,
    sceneAlt: "Whitcombe Massage Clinic concept pages shown in a perspective layout",
  },
  next: {
    slug: "ashford-whole-life-clinic",
    name: "Ashford Whole Life Clinic",
    line: "That Starts By Listening.",
    text: "A quiet, monochrome page with one warm photo, two plain promises and the name set huge at the bottom.",
  },
};
