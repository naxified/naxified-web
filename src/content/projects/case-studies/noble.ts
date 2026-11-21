import type { CaseStudy } from "@/content/projects/caseStudies";
import nobleHero from "@/assets/case-studies/noble/hero.webp";
import nobleHeroBackdrop from "@/assets/case-studies/noble/hero-backdrop.webp";
import nobleSceneFramed from "@/assets/case-studies/noble/scene-framed.webp";
import nobleSceneIso from "@/assets/case-studies/noble/scene-iso.webp";
import noblePage from "@/assets/projects/noble.webp";

// The Noble Smile case study, in the shape of the GPA LLP one (asked by the client: every project gets the
// same page). Only what the screenshots show; no results, quotes or years until the client supplies them.
export const nobleCaseStudy: CaseStudy = {
  slug: "noble-smile",
  name: "Noble Smile",
  description:
    "How Naxified designed a website for Noble Smile, a family and cosmetic dental practice in Katy, Texas, that puts the founding dentist and booking first.",
  title: "Putting The Dentist",
  accent: "In The Picture.",
  lead: "Noble Smile is a family and cosmetic dental practice in Katy, Texas, led by Dr. Allen Jahangiri. We designed a website that introduces the dentist first and keeps booking a visit within reach.",
  facts: [
    { label: "Client", value: "Noble Smile" },
    { label: "Industry", value: "Dental Practice" },
    { label: "Location", value: "Katy, Texas" },
    { label: "Services", value: "Website Design" },
  ],
  scene: nobleSceneFramed,
  sceneAlt: "Noble Smile homepage design on a desktop screen",
  brief: {
    title: ["Feel Personal,", "Look Premium."],
    text: "Patients choose a dentist on trust and on comfort. The site had to show who will treat them, prove the practice is well reviewed and make booking or calling effortless.",
  },
  approach: {
    title: ["Answer The Questions", "Patients Bring."],
    text: "We built the page around what a new patient wants to know: who is the dentist, is the practice trusted, what does it offer and what if I am nervous. The founder, the reviews, the technology and the sedation options each answer one of them in turn.",
  },
  decisions: {
    title: "Three Decisions",
    accent: "On The First Screen.",
    lead: "Before anyone scrolls, the Noble Smile homepage makes a promise, introduces the dentist behind it and puts booking, calling and the review score in one line. Hover a decision to find it on the page.",
    path: ["Noble Smile", "Homepage", "Desktop"],
    screen: nobleHero,
    screenAlt: "The Noble Smile homepage hero, with three design decisions highlighted",
    screenWidth: 1200,
    viewHeight: 745,
    backdrop: nobleHeroBackdrop,
    layers: [
      { name: "Background Photo", kind: "image", file: "hero-photo.jpg", rect: { x: 0, y: 0, w: 1200, h: 745 } },
      { name: "Announcement Bar", kind: "shape", rect: { x: 0, y: 0, w: 1200, h: 37 } },
      { name: "Logo", kind: "image", file: "noble-smile-logo.svg", rect: { x: 35, y: 58, w: 178, h: 34 } },
      { name: "Menu", kind: "text", rect: { x: 312, y: 66, w: 518, h: 18 } },
      { name: "Phone Number", kind: "text", rect: { x: 930, y: 65, w: 117, h: 19 } },
      { name: "Book A Visit Button", kind: "shape", rect: { x: 1059, y: 51, w: 110, h: 45 } },
      { name: "Headline", kind: "text", rect: { x: 76, y: 309, w: 479, h: 70 } },
      { name: "Headline, Line 2", kind: "text", rect: { x: 73, y: 378, w: 570, h: 76 } },
      { name: "Intro", kind: "text", rect: { x: 71, y: 467, w: 417, h: 70 } },
      { name: "Book Visit Button", kind: "shape", rect: { x: 71, y: 570, w: 171, h: 53 } },
      { name: "Call Button", kind: "shape", rect: { x: 248, y: 570, w: 176, h: 54 } },
      { name: "Google Rating", kind: "text", rect: { x: 72, y: 650, w: 450, h: 19 } },
      { name: "Founder Badge", kind: "shape", rect: { x: 946, y: 641, w: 219, h: 64 } },
    ],
    marks: [
      {
        decision: 1,
        label: "Headline",
        pin: "ps-t",
        size: "596 × 168",
        box: { left: "5%", top: "39.732%", width: "49.667%", height: "22.55%" },
        crop: { width: "201.342%", left: "-10.067%", top: "-176.19%" },
      },
      {
        decision: 2,
        label: "The Founder",
        pin: "ps-t",
        size: "476 × 592",
        box: { left: "58.333%", top: "17.718%", width: "39.667%", height: "79.463%" },
        crop: { width: "252.101%", left: "-147.059%", top: "-22.297%" },
      },
      {
        decision: 3,
        label: "Booking Row",
        pin: "ps-tr",
        size: "476 × 120",
        box: { left: "5%", top: "75.168%", width: "39.667%", height: "16.107%" },
        crop: { width: "252.101%", left: "-12.605%", top: "-466.667%" },
      },
      {
        decision: 3,
        pin: "ps-l",
        size: "256 × 54",
        box: { left: "76.833%", top: "6.174%", width: "21.333%", height: "7.248%" },
        crop: { width: "468.75%", left: "-360.156%", top: "-85.185%" },
      },
    ],
    items: [
      {
        where: "The Headline",
        title: "A Promise With A Name",
        text: "“Beautiful smiles, thoughtfully made.” The lines under it name the services, the town and the dentist, “Led by Dr. Allen Jahangiri and a team of five doctors since 2011”, so the promise has a person behind it.",
      },
      {
        where: "The Founder Photo",
        title: "The Dentist Is The Hero",
        text: "Instead of a stock smile, the hero is Dr. Allen Jahangiri himself, with a small card that reads “Founder · Six-time Top Doc”, so patients meet the person who will care for them before they book.",
      },
      {
        where: "The Booking Row",
        title: "Book, Call Or Check Reviews",
        text: "“Book your visit” and “Call (281) 394-2929” sit side by side, with “5.0 from 1,500+ Google reviews” and “Accepting new patients” right under them, and the same dark button returns in the menu.",
      },
    ],
  },
  fullPage: { screen: noblePage, screenAlt: "Full Noble Smile homepage" },
  result: {
    title: ["A Website That", "Feels Like A Welcome."],
    text: "The new site gives Noble Smile a personal first impression, two easy ways to book and proof placed where patients decide.",
    scene: nobleSceneIso,
    sceneAlt: "Noble Smile pages shown in a perspective layout",
  },
  next: {
    slug: "prestige-staffing",
    name: "Prestige Staffing",
    line: "Split At The Search Bar.",
    text: "Job seekers and employers split at the search bar, so neither has to scroll through content meant for the other.",
  },
};
