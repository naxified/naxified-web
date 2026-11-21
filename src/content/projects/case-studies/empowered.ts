import type { CaseStudy } from "@/content/projects/caseStudies";
import empoweredHero from "@/assets/case-studies/empowered/hero.webp";
import empoweredHeroBackdrop from "@/assets/case-studies/empowered/hero-backdrop.webp";
import empoweredSceneFramed from "@/assets/case-studies/empowered/scene-framed.webp";
import empoweredSceneIso from "@/assets/case-studies/empowered/scene-iso.webp";
import empoweredPage from "@/assets/projects/empowered.webp";

// The Empowered Staffing case study, in the shape of the GPA LLP one (asked by the client: every project gets the
// same page). Only what the screenshots show; no results, quotes or years until the client supplies them.
export const empoweredCaseStudy: CaseStudy = {
  slug: "empowered-staffing",
  name: "Empowered Staffing",
  description:
    "How Naxified designed a website for Empowered Staffing, a recruitment firm in the United States, that gives employers and job seekers their own way in.",
  title: "Serving Both Sides",
  accent: "Of The Hire.",
  lead: "Empowered Staffing handles permanent placement, contract staffing and recruitment process outsourcing across eight industries in the United States. We designed a website that lets employers and job seekers each start in the right place.",
  facts: [
    { label: "Client", value: "Empowered Staffing" },
    { label: "Industry", value: "Staffing" },
    { label: "Location", value: "United States" },
    { label: "Services", value: "Website Design" },
  ],
  scene: empoweredSceneFramed,
  sceneAlt: "Empowered Staffing homepage design on a desktop screen",
  brief: {
    title: ["Speak To Employers,", "Welcome Candidates."],
    text: "A staffing firm sells to two audiences at once. The site had to win the trust of hiring managers without leaving job seekers lost on a page written for someone else.",
  },
  approach: {
    title: ["Let Visitors Choose", "Before They Read."],
    text: "We put the choice between hiring and job hunting at the very top, then built the employer story around proof: a named client quote, the size of the candidate network and the press the founders have earned. The asks stay short and direct, from “Start a search” to “Contact us”.",
  },
  decisions: {
    title: "Three Decisions",
    accent: "On The First Screen.",
    lead: "Before anyone scrolls, the Empowered Staffing homepage asks who you are, makes one promise to employers and backs it with a client’s own words. Hover a decision to find it on the page.",
    path: ["Empowered Staffing", "Homepage", "Desktop"],
    screen: empoweredHero,
    screenAlt: "The Empowered Staffing homepage hero, with three design decisions highlighted",
    screenWidth: 1200,
    viewHeight: 730,
    backdrop: empoweredHeroBackdrop,
    layers: [
      { name: "Background", kind: "image", file: "hero-bg.png", rect: { x: 0, y: 0, w: 1200, h: 730 } },
      { name: "Logo", kind: "image", file: "empowered-staffing-logo.svg", rect: { x: 48, y: 22, w: 172, h: 42 } },
      { name: "Menu", kind: "shape", rect: { x: 364, y: 19, w: 415, h: 48 } },
      { name: "Phone Number", kind: "text", rect: { x: 922, y: 35, w: 90, h: 17 } },
      { name: "Contact Button", kind: "shape", rect: { x: 1024, y: 21, w: 128, h: 45 } },
      { name: "Audience Switch", kind: "shape", rect: { x: 48, y: 125, w: 229, h: 49 } },
      { name: "Eyebrow", kind: "text", rect: { x: 48, y: 201, w: 294, h: 14 } },
      { name: "Headline", kind: "text", rect: { x: 50, y: 233, w: 550, h: 62 } },
      { name: "Headline, Line 2", kind: "text", rect: { x: 50, y: 297, w: 384, h: 70 } },
      { name: "Headline, Line 3", kind: "text", rect: { x: 50, y: 357, w: 340, h: 58 } },
      { name: "Intro", kind: "text", rect: { x: 48, y: 445, w: 460, h: 98 } },
      { name: "Start Search Button", kind: "shape", rect: { x: 48, y: 575, w: 169, h: 55 } },
      { name: "Process Button", kind: "shape", rect: { x: 222, y: 576, w: 186, h: 54 } },
      { name: "Team Photo", kind: "image", file: "team-photo.jpg", rect: { x: 755, y: 147, w: 397, h: 472 } },
      { name: "Client Quote", kind: "shape", rect: { x: 670, y: 420, w: 294, h: 164 } },
      { name: "Database Stat", kind: "shape", rect: { x: 853, y: 560, w: 280, h: 125 } },
      { name: "Divider", kind: "text", rect: { x: 46, y: 663, w: 568, h: 10 } },
      { name: "Featured In", kind: "text", rect: { x: 48, y: 688, w: 218, h: 17 } },
      { name: "Press Logos", kind: "image", file: "press-logos.svg", rect: { x: 212, y: 686, w: 342, h: 21 } },
    ],
    marks: [
      {
        decision: 1,
        label: "Audience Switch",
        pin: "ps-t",
        size: "252 × 72",
        box: { left: "3%", top: "15.479%", width: "21%", height: "9.863%" },
        crop: { width: "476.19%", left: "-14.286%", top: "-156.944%" },
      },
      {
        decision: 2,
        label: "Headline",
        pin: "ps-tr",
        size: "574 × 202",
        box: { left: "3.167%", top: "30.411%", width: "47.833%", height: "27.671%" },
        crop: { width: "209.059%", left: "-6.62%", top: "-109.901%" },
      },
      {
        decision: 3,
        label: "Client Proof",
        pin: "ps-t",
        size: "486 × 288",
        box: { left: "54.833%", top: "55.89%", width: "40.5%", height: "39.452%" },
        crop: { width: "246.914%", left: "-135.391%", top: "-141.667%" },
      },
    ],
    items: [
      {
        where: "The Audience Switch",
        title: "Two Doors Above The Headline",
        text: "“I’m hiring” and “I’m looking for a job” sit above everything else, so each visitor picks a side first and reads only what is meant for them.",
      },
      {
        where: "The Headline",
        title: "A Promise Employers Want",
        text: "“Build the team your company has envisioned.” The last words turn bold, and the line under it names the services and industries, so an employer knows in seconds whether the firm fits.",
      },
      {
        where: "The Client Proof",
        title: "Proof From A Named Client",
        text: "“…feel like an extension of our team” comes from Frank Nicodem, VP of Operations at Fusion92, and sits on the team photo above “20,000+” candidates, so the promise arrives with evidence.",
      },
    ],
  },
  fullPage: { screen: empoweredPage, screenAlt: "Full Empowered Staffing homepage" },
  result: {
    title: ["A Website That", "Sorts Every Visitor."],
    text: "The new site gives Empowered Staffing a confident first impression, a clear door for each audience and proof placed where employers decide.",
    scene: empoweredSceneIso,
    sceneAlt: "Empowered Staffing pages shown in a perspective layout",
  },
  next: {
    slug: "noble-smile",
    name: "Noble Smile",
    line: "The Dentist Is The Hero.",
    text: "The founding dentist is the hero image, with booking, a call button and the review score in one line under the headline.",
  },
};
