import type { CaseStudy } from "@/content/projects/caseStudies";
import hartwellHero from "@/assets/case-studies/hartwell/hero.webp";
import hartwellHeroBackdrop from "@/assets/case-studies/hartwell/hero-backdrop.webp";
import hartwellSceneFramed from "@/assets/case-studies/hartwell/scene-framed.webp";
import hartwellSceneIso from "@/assets/case-studies/hartwell/scene-iso.webp";
import hartwellPage from "@/assets/projects/hartwell.webp";

// The Hartwell Counseling Group case study: a concept design for a fictional brand (from the client's design canvas, asked by the
// client: every design is its own project). The page says so; names, people, reviews and numbers are sample content.
export const hartwellCaseStudy: CaseStudy = {
  slug: "hartwell-counseling-group",
  name: "Hartwell Counseling Group",
  description:
    "A concept homepage Naxified designed for Hartwell Counseling Group, a fictional counseling practice in Fayetteville, built around a free first call.",
  title: "Making Counseling",
  accent: "Feel Easy To Start.",
  lead: "Hartwell Counseling Group is a fictional counseling practice in Fayetteville, North Carolina, made up for this concept. We designed a homepage that makes the first step, a free call, feel calm and small.",
  facts: [
    { label: "Client", value: "Hartwell Counseling Group (Fictional)" },
    { label: "Industry", value: "Counseling Concept" },
    { label: "Location", value: "Fayetteville, North Carolina" },
    { label: "Services", value: "Concept Website Design" },
  ],
  scene: hartwellSceneFramed,
  sceneAlt: "Hartwell Counseling Group concept homepage design on a desktop screen",
  brief: {
    title: ["Lower The Bar", "To The First Call."],
    text: "People look for a therapist on a hard day. The page had to feel calm, say who it helps and make reaching out feel like a small step.",
  },
  approach: {
    title: ["One Calm Promise,", "One Small Step."],
    text: "We set a soft headline over a quiet blue photo, offered a free 15-minute call and listed who the practice helps, military families included, so visitors find themselves at once.",
  },
  decisions: {
    title: "Three Decisions",
    accent: "On The First Screen.",
    lead: "Before anyone scrolls, the Hartwell homepage makes a calm promise, lists who it helps and offers a free call with reviews beside it. Hover a decision to find it on the page.",
    path: ["Hartwell Counseling Group", "Homepage", "Desktop"],
    screen: hartwellHero,
    screenAlt: "The Hartwell Counseling Group homepage hero, with three design decisions highlighted",
    screenWidth: 1200,
    viewHeight: 769,
    backdrop: hartwellHeroBackdrop,
    layers: [
      { name: "Background Photo", kind: "image", file: "hartwell-hero.jpg", rect: { x: 0, y: 0, w: 1200, h: 769 } },
      { name: "Logo", kind: "image", file: "hartwell-logo.svg", rect: { x: 67, y: 63, w: 212, h: 28 } },
      { name: "Menu", kind: "text", rect: { x: 415, y: 9, w: 456, h: 76 } },
      { name: "Book A Free Call Button", kind: "shape", rect: { x: 973, y: 58, w: 160, h: 40 } },
      { name: "Who We Help", kind: "shape", rect: { x: 900, y: 208, w: 262, h: 208 } },
      { name: "Headline", kind: "text", rect: { x: 67, y: 312, w: 683, h: 143 } },
      { name: "Intro", kind: "text", rect: { x: 67, y: 478, w: 392, h: 70 } },
      { name: "Free Call", kind: "shape", rect: { x: 57, y: 565, w: 417, h: 108 } },
    ],
    marks: [
      {
        decision: 1,
        label: "Headline",
        pin: "ps-tr",
        size: "703 × 255",
        box: { left: "4.75%", top: "39.272%", width: "58.583%", height: "33.16%" },
        crop: { width: "170.697%", left: "-8.108%", top: "-118.431%" },
      },
      {
        decision: 2,
        label: "Who We Help",
        pin: "ps-l",
        size: "262 × 208",
        box: { left: "75%", top: "27.048%", width: "21.833%", height: "27.048%" },
        crop: { width: "458.015%", left: "-343.511%", top: "-100%" },
      },
      {
        decision: 3,
        label: "Free Call",
        pin: "ps-t",
        size: "417 × 108",
        box: { left: "4.75%", top: "73.472%", width: "34.75%", height: "14.044%" },
        crop: { width: "287.77%", left: "-13.669%", top: "-523.148%" },
      },
    ],
    items: [
      {
        where: "The Headline",
        title: "A Promise In Plain Words",
        text: "“Clear Skies Start With One Honest Talk.” sits on a calm blue photo, with a line about therapists for adults, couples, kids and military families, often within the week.",
      },
      {
        where: "The Help List",
        title: "Find Yourself At Once",
        text: "Individual therapy, couples counseling, kids and teens, and military families are listed on the first screen, each one a door to its own page.",
      },
      {
        where: "The Free Call",
        title: "A Small First Step",
        text: "“Book A Free 15 Min Call” leads, “Find A Therapist” follows, and the Google and Facebook ratings sit right under them.",
      },
    ],
  },
  fullPage: { screen: hartwellPage, screenAlt: "Full Hartwell Counseling Group concept homepage" },
  result: {
    title: ["A Practice That", "Feels Safe To Call."],
    text: "The concept gives a counseling practice a quiet first screen where every visitor can see themselves and take a small first step.",
    scene: hartwellSceneIso,
    sceneAlt: "Hartwell Counseling Group concept pages shown in a perspective layout",
  },
  next: {
    slug: "bayline-massage-and-bodywork",
    name: "Bayline Massage & Bodywork",
    line: "Booked From The Hero.",
    text: "A booking bar sits right on the hero photo: pick the treatment and length, see the price and the first opening.",
  },
};
