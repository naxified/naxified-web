import type { CaseStudy } from "@/content/projects/caseStudies";
import aggHero from "@/assets/case-studies/agg/hero.webp";
import aggHeroBackdrop from "@/assets/case-studies/agg/hero-backdrop.webp";
import aggSceneFramed from "@/assets/case-studies/agg/scene-framed.webp";
import aggSceneIso from "@/assets/case-studies/agg/scene-iso.webp";
import aggPage from "@/assets/projects/agg.webp";

// The AGG Legal Staffing case study, in the shape of the GPA LLP one (asked by the client: every project gets the
// same page). Only what the screenshots show; no results, quotes or years until the client supplies them.
export const aggCaseStudy: CaseStudy = {
  slug: "agg-legal-staffing",
  name: "AGG Legal Staffing",
  description:
    "How Naxified designed a website for AGG Legal Staffing, a legal staffing agency in California and Nevada, that gives hiring firms and candidates their own door.",
  title: "Giving A Staffing Agency",
  accent: "Two Front Doors.",
  lead: "AGG Legal Staffing places attorneys, paralegals and legal staff with law firms and in-house legal departments in California and Nevada. We designed a website that gives hiring firms and legal professionals their own path from the first screen.",
  facts: [
    { label: "Client", value: "AGG Legal Staffing" },
    { label: "Industry", value: "Legal Staffing" },
    { label: "Location", value: "California And Nevada" },
    { label: "Services", value: "Website Design" },
  ],
  scene: aggSceneFramed,
  sceneAlt: "AGG Legal Staffing homepage design on a desktop screen",
  brief: {
    title: ["Serve Two Audiences,", "Lose Neither."],
    text: "A legal staffing agency sells to law firms and recruits from the same profession. The site had to speak to both at once, without making either one search for the way in.",
  },
  approach: {
    title: ["Split The Paths", "On The First Screen."],
    text: "We put a clear choice beside the headline: one door for firms hiring talent, one for legal professionals thinking about a move. The rest of the page, from services to the people behind the agency, follows from that first click.",
  },
  decisions: {
    title: "Three Decisions",
    accent: "On The First Screen.",
    lead: "Before anyone scrolls, the AGG homepage makes a bold promise, asks visitors who they are and puts a real team behind the agency. Hover a decision to find it on the page.",
    path: ["AGG Legal Staffing", "Homepage", "Desktop"],
    screen: aggHero,
    screenAlt: "The AGG Legal Staffing homepage hero, with three design decisions highlighted",
    screenWidth: 1200,
    viewHeight: 775,
    backdrop: aggHeroBackdrop,
    layers: [
      { name: "Background Photo", kind: "image", file: "hero-photo.jpg", rect: { x: 0, y: 0, w: 1200, h: 775 } },
      { name: "Logo", kind: "image", file: "agg-logo.svg", rect: { x: 82, y: 32, w: 144, h: 36 } },
      { name: "Menu", kind: "text", rect: { x: 292, y: 40, w: 549, h: 21 } },
      { name: "Phone Number", kind: "text", rect: { x: 907, y: 41, w: 83, h: 18 } },
      { name: "Hire Talent Button", kind: "shape", rect: { x: 999, y: 28, w: 126, h: 44 } },
      { name: "Eyebrow", kind: "shape", rect: { x: 79, y: 179, w: 365, h: 41 } },
      { name: "Headline", kind: "text", rect: { x: 80, y: 257, w: 509, h: 101 } },
      { name: "Headline, Line 2", kind: "text", rect: { x: 80, y: 376, w: 574, h: 112 } },
      { name: "Intro Heading", kind: "text", rect: { x: 78, y: 603, w: 413, h: 23 } },
      { name: "Intro", kind: "text", rect: { x: 78, y: 628, w: 423, h: 77 } },
      { name: "Team Avatars", kind: "image", file: "team-avatars.png", rect: { x: 80, y: 724, w: 73, h: 31 } },
      { name: "Team Line", kind: "text", rect: { x: 157, y: 730, w: 211, h: 19 } },
      { name: "Start Here Panel", kind: "shape", rect: { x: 696, y: 512, w: 424, h: 242 } },
    ],
    marks: [
      {
        decision: 1,
        label: "Headline",
        pin: "ps-tr",
        size: "604 × 256",
        box: { left: "5.5%", top: "31.742%", width: "50.333%", height: "33.032%" },
        crop: { width: "198.675%", left: "-10.927%", top: "-96.094%" },
      },
      {
        decision: 2,
        label: "Two Doors",
        pin: "ps-t",
        size: "448 × 266",
        box: { left: "57%", top: "64.516%", width: "37.333%", height: "34.323%" },
        crop: { width: "267.857%", left: "-152.679%", top: "-187.97%" },
      },
      {
        decision: 3,
        label: "Founder Line",
        pin: "ps-t",
        size: "446 × 174",
        box: { left: "5.5%", top: "76.387%", width: "37.167%", height: "22.452%" },
        crop: { width: "269.058%", left: "-14.798%", top: "-340.23%" },
      },
    ],
    items: [
      {
        where: "The Headline",
        title: "A Promise That Stands Out",
        text: "“More than you expect.” The last word turns into a warm gradient over the city at dusk, so the promise is the first thing anyone reads.",
      },
      {
        where: "The Start Here Panel",
        title: "Two Doors, One Choice",
        text: "Under “Start here”, firms pick “I’m hiring legal talent” and candidates pick “I’m a legal professional”, so each audience finds its own path in one click.",
      },
      {
        where: "The Founder Line",
        title: "People Behind The Agency",
        text: "“Our 25 years working inside law firms” and the faces beside “Work directly with Amy and her team” tell visitors they will work with experienced people they can name.",
      },
    ],
  },
  fullPage: { screen: aggPage, screenAlt: "Full AGG Legal Staffing homepage" },
  result: {
    title: ["A Website That", "Opens Both Doors."],
    text: "The new site gives AGG a confident first impression and a clear, separate path for the firms that hire and the professionals they place.",
    scene: aggSceneIso,
    sceneAlt: "AGG Legal Staffing pages shown in a perspective layout",
  },
  next: {
    slug: "culturefit-talent-partners",
    name: "CultureFit Talent Partners",
    line: "One Circled Word.",
    text: "One hand-circled word carries the promise, and two buttons split employers from candidates on the first screen.",
  },
};
