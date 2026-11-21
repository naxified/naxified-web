import type { CaseStudy } from "@/content/projects/caseStudies";
import ssusaHero from "@/assets/case-studies/ssusa/hero.webp";
import ssusaHeroBackdrop from "@/assets/case-studies/ssusa/hero-backdrop.webp";
import ssusaSceneFramed from "@/assets/case-studies/ssusa/scene-framed.webp";
import ssusaSceneIso from "@/assets/case-studies/ssusa/scene-iso.webp";
import ssusaPage from "@/assets/projects/ssusa.webp";

// The Staffing Service USA case study, in the shape of the GPA LLP one (asked by the client: every project gets the
// same page). Only what the screenshots show; no results, quotes or years until the client supplies them.
export const ssusaCaseStudy: CaseStudy = {
  slug: "staffing-service-usa",
  name: "Staffing Service USA",
  description:
    "How Naxified designed a website for Staffing Service USA, a staffing agency in Central Pennsylvania, that gives employers and job seekers each their own door.",
  title: "Giving Employers And Workers",
  accent: "Their Own Door.",
  lead: "Staffing Service USA is a staffing agency serving Central Pennsylvania and clients nationwide. We designed a website that sends employers and job seekers down their own path from the first screen.",
  facts: [
    { label: "Client", value: "Staffing Service USA" },
    { label: "Industry", value: "Staffing" },
    { label: "Location", value: "Central Pennsylvania" },
    { label: "Services", value: "Website Design" },
  ],
  scene: ssusaSceneFramed,
  sceneAlt: "Staffing Service USA homepage design on a desktop screen",
  brief: {
    title: ["Serve Two Audiences,", "Lose Neither."],
    text: "A staffing agency has two kinds of visitor: companies that need people and people who need work. The site had to welcome both at once and show the history and local reputation that make the agency worth trusting.",
  },
  approach: {
    title: ["Split The Path,", "Share The Proof."],
    text: "We gave employers and job seekers a button each, side by side under the headline, and repeated the same pair in the menu. The facts both audiences care about, from the review score to the year the agency began, sit in one strip right below.",
  },
  decisions: {
    title: "Three Decisions",
    accent: "On The First Screen.",
    lead: "Before anyone scrolls, the Staffing Service USA homepage makes a promise, splits its visitors in two and backs both paths with proof. Hover a decision to find it on the page.",
    path: ["Staffing Service USA", "Homepage", "Desktop"],
    screen: ssusaHero,
    screenAlt: "The Staffing Service USA homepage hero, with three design decisions highlighted",
    screenWidth: 1200,
    viewHeight: 760,
    backdrop: ssusaHeroBackdrop,
    layers: [
      { name: "Background Photo", kind: "image", file: "hero-photo.jpg", rect: { x: 0, y: 0, w: 1200, h: 760 } },
      { name: "Locations", kind: "text", rect: { x: 71, y: 9, w: 247, h: 20 } },
      { name: "Phone Number", kind: "text", rect: { x: 945, y: 10, w: 82, h: 18 } },
      { name: "Employee Portal", kind: "text", rect: { x: 1041, y: 10, w: 89, h: 18 } },
      { name: "Logo", kind: "image", file: "ssusa-logo.svg", rect: { x: 90, y: 46, w: 172, h: 39 } },
      { name: "Menu", kind: "text", rect: { x: 339, y: 57, w: 460, h: 21 } },
      { name: "Search Jobs Button", kind: "shape", rect: { x: 876, y: 43, w: 111, h: 44 } },
      { name: "Request Talent Button", kind: "shape", rect: { x: 991, y: 43, w: 128, h: 44 } },
      { name: "Anniversary Pill", kind: "shape", rect: { x: 70, y: 197, w: 312, h: 36 } },
      { name: "Headline", kind: "text", rect: { x: 72, y: 261, w: 462, h: 81 } },
      { name: "Headline, Line 2", kind: "text", rect: { x: 72, y: 343, w: 704, h: 74 } },
      { name: "Intro", kind: "text", rect: { x: 71, y: 447, w: 552, h: 78 } },
      { name: "Request Talent Button", kind: "shape", rect: { x: 71, y: 554, w: 246, h: 54 } },
      { name: "Find Work Button", kind: "shape", rect: { x: 321, y: 554, w: 203, h: 54 } },
      { name: "Divider", kind: "text", rect: { x: 72, y: 646, w: 1056, h: 6 } },
      { name: "Review Score", kind: "text", rect: { x: 71, y: 672, w: 210, h: 54 } },
      { name: "Founding Year", kind: "text", rect: { x: 334, y: 672, w: 227, h: 54 } },
      { name: "Offices", kind: "text", rect: { x: 597, y: 672, w: 165, h: 54 } },
      { name: "Membership", kind: "text", rect: { x: 861, y: 670, w: 223, h: 56 } },
    ],
    marks: [
      {
        decision: 1,
        label: "Two Doors",
        pin: "ps-t",
        size: "477 × 78",
        box: { left: "4.917%", top: "71.316%", width: "39.75%", height: "10.263%" },
        crop: { width: "251.572%", left: "-12.369%", top: "-694.872%" },
      },
      {
        decision: 1,
        pin: "ps-l",
        size: "263 × 60",
        box: { left: "72.167%", top: "4.605%", width: "21.917%", height: "7.895%" },
        crop: { width: "456.274%", left: "-329.278%", top: "-58.333%" },
      },
      {
        decision: 2,
        label: "Headline",
        pin: "ps-tr",
        size: "732 × 180",
        box: { left: "4.833%", top: "32.895%", width: "61%", height: "23.684%" },
        crop: { width: "163.934%", left: "-7.923%", top: "-138.889%" },
      },
      {
        decision: 3,
        label: "Proof Strip",
        pin: "ps-t",
        size: "1082 × 80",
        box: { left: "4.917%", top: "86.842%", width: "90.167%", height: "10.526%" },
        crop: { width: "110.906%", left: "-5.453%", top: "-825%" },
      },
      {
        decision: 3,
        pin: "ps-t",
        size: "336 × 56",
        box: { left: "4.833%", top: "24.605%", width: "28%", height: "7.368%" },
        crop: { width: "357.143%", left: "-17.262%", top: "-333.929%" },
      },
    ],
    items: [
      {
        where: "The Two Buttons",
        title: "A Button For Each Visitor",
        text: "“I’m hiring” in red and “I’m looking for work” in white sit side by side, and the same pair returns in the menu as “Search jobs” and “Request talent”, so nobody reads a page meant for someone else.",
      },
      {
        where: "The Headline",
        title: "A Promise For Both Sides",
        text: "“Employment solutions begin here.” works for an employer and a job seeker alike, and the last word turns to a soft italic so the line ends on the agency itself.",
      },
      {
        where: "The Proof Strip",
        title: "History You Can Check",
        text: "“4.8” from “544 first-party reviews”, “1985”, “4 offices” and “ASA” line up under the buttons, while “Celebrating 40 years of excellence” opens the hero, so trust is settled before the first click.",
      },
    ],
  },
  fullPage: { screen: ssusaPage, screenAlt: "Full Staffing Service USA homepage" },
  result: {
    title: ["A Website That", "Opens Both Doors."],
    text: "The new site gives Staffing Service USA a clear path for employers and job seekers alike and puts its history and reviews where both can see them.",
    scene: ssusaSceneIso,
    sceneAlt: "Staffing Service USA pages shown in a perspective layout",
  },
  next: {
    slug: "pets-lounge",
    name: "Pets Lounge",
    line: "Groom Or Shop, One Place.",
    text: "Services, prices and booking sit in one clear path for busy pet owners.",
  },
};
