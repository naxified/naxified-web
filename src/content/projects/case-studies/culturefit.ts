import type { CaseStudy } from "@/content/projects/caseStudies";
import culturefitHero from "@/assets/case-studies/culturefit/hero.webp";
import culturefitHeroBackdrop from "@/assets/case-studies/culturefit/hero-backdrop.webp";
import culturefitSceneFramed from "@/assets/case-studies/culturefit/scene-framed.webp";
import culturefitSceneIso from "@/assets/case-studies/culturefit/scene-iso.webp";
import culturefitPage from "@/assets/projects/culturefit.webp";

// The CultureFit Talent Partners case study, in the shape of the GPA LLP one (asked by the client: every project gets the
// same page). Only what the screenshots show; no results, quotes or years until the client supplies them.
export const culturefitCaseStudy: CaseStudy = {
  slug: "culturefit-talent-partners",
  name: "CultureFit Talent Partners",
  description:
    "How Naxified designed a website for CultureFit Talent Partners, a Chicago recruiting firm hiring nationwide, that gives employers and candidates their own path.",
  title: "Putting Execution",
  accent: "Front And Center.",
  lead: "CultureFit Talent Partners is a recruiting firm in Chicago that hires for organizations nationwide. We designed a website that makes its promise in one circled word and gives employers and candidates their own way in.",
  facts: [
    { label: "Client", value: "CultureFit Talent Partners" },
    { label: "Industry", value: "Recruiting" },
    { label: "Location", value: "Chicago, Nationwide" },
    { label: "Services", value: "Website Design" },
  ],
  scene: culturefitSceneFramed,
  sceneAlt: "CultureFit Talent Partners homepage design on a desktop screen",
  brief: {
    title: ["Sound Urgent,", "Stay Credible."],
    text: "Companies call a recruiter when a role cannot wait. The site had to show speed and a real track record, and still give job seekers a clear way to the open roles.",
  },
  approach: {
    title: ["Lead With The Promise,", "Back It With Proof."],
    text: "We built the first screen around one sentence and one circled word, then placed the firm’s credentials in a strip right under it. Employers and candidates each get a button of their own, in the header and in the hero.",
  },
  decisions: {
    title: "Three Decisions",
    accent: "On The First Screen.",
    lead: "Before anyone scrolls, the CultureFit homepage circles its promise, splits employers from candidates and closes with proof. Hover a decision to find it on the page.",
    path: ["CultureFit Talent Partners", "Homepage", "Desktop"],
    screen: culturefitHero,
    screenAlt: "The CultureFit Talent Partners homepage hero, with three design decisions highlighted",
    screenWidth: 1200,
    viewHeight: 780,
    backdrop: culturefitHeroBackdrop,
    layers: [
      { name: "Background Photo", kind: "image", file: "hero-photo.jpg", rect: { x: 0, y: 0, w: 1200, h: 780 } },
      { name: "Certification Line", kind: "text", rect: { x: 50, y: 11, w: 296, h: 16 } },
      { name: "Phone Number", kind: "text", rect: { x: 937, y: 11, w: 77, h: 16 } },
      { name: "Candidates Link", kind: "text", rect: { x: 1028, y: 11, w: 121, h: 16 } },
      { name: "Divider", kind: "text", rect: { x: 50, y: 33, w: 1104, h: 6 } },
      { name: "Logo", kind: "image", file: "culturefit-logo.svg", rect: { x: 50, y: 53, w: 164, h: 45 } },
      { name: "Menu", kind: "text", rect: { x: 309, y: 68, w: 443, h: 22 } },
      { name: "Open Roles Button", kind: "shape", rect: { x: 849, y: 54, w: 108, h: 45 } },
      { name: "Consultation Button", kind: "shape", rect: { x: 963, y: 54, w: 186, h: 45 } },
      { name: "Eyebrow", kind: "text", rect: { x: 50, y: 279, w: 378, h: 16 } },
      { name: "Headline", kind: "text", rect: { x: 53, y: 324, w: 738, h: 72 } },
      { name: "Headline, Line 2", kind: "text", rect: { x: 54, y: 397, w: 630, h: 70 } },
      { name: "Hand-Drawn Circle", kind: "image", file: "circle-stroke.svg", rect: { x: 30, y: 386, w: 383, h: 110 } },
      { name: "Intro", kind: "text", rect: { x: 52, y: 505, w: 728, h: 72 } },
      { name: "Consultation Button", kind: "shape", rect: { x: 51, y: 603, w: 234, h: 54 } },
      { name: "Role Search Button", kind: "shape", rect: { x: 291, y: 603, w: 179, h: 55 } },
      { name: "Stats Divider", kind: "text", rect: { x: 50, y: 706, w: 1100, h: 6 } },
      { name: "Founded Stat", kind: "text", rect: { x: 51, y: 731, w: 112, h: 43 } },
      { name: "Certification Stat", kind: "text", rect: { x: 345, y: 731, w: 182, h: 43 } },
      { name: "Inc. 5000 Stat", kind: "text", rect: { x: 619, y: 731, w: 143, h: 43 } },
      { name: "Ranking Stat", kind: "text", rect: { x: 892, y: 731, w: 247, h: 44 } },
    ],
    marks: [
      {
        decision: 1,
        label: "Circled Word",
        pin: "ps-tr",
        size: "782 × 186",
        box: { left: "1.833%", top: "40.256%", width: "65.167%", height: "23.846%" },
        crop: { width: "153.453%", left: "-2.813%", top: "-168.817%" },
      },
      {
        decision: 2,
        label: "Two Paths",
        pin: "ps-t",
        size: "442 × 77",
        box: { left: "3.333%", top: "75.897%", width: "36.833%", height: "9.872%" },
        crop: { width: "271.493%", left: "-9.05%", top: "-768.831%" },
      },
      {
        decision: 2,
        pin: "ps-l",
        size: "322 × 65",
        box: { left: "69.833%", top: "5.641%", width: "26.833%", height: "8.333%" },
        crop: { width: "372.671%", left: "-260.248%", top: "-67.692%" },
      },
      {
        decision: 3,
        label: "Proof Strip",
        pin: "ps-t",
        size: "1112 × 62",
        box: { left: "3.333%", top: "92.051%", width: "92.667%", height: "7.949%" },
        crop: { width: "107.914%", left: "-3.597%", top: "-1158.065%" },
      },
    ],
    items: [
      {
        where: "The Circled Word",
        title: "One Word Carries The Promise",
        text: "“When hiring is critical, execution matters.” A hand-drawn circle around “execution” tells employers what CultureFit sells before they read a single line below it.",
      },
      {
        where: "The Two Buttons",
        title: "Employers And Candidates Split",
        text: "“Schedule a consultation” is the filled button for employers and “I’m looking for a role” sits beside it for candidates, the same split as “Open Roles” and “Schedule a Consultation” in the header.",
      },
      {
        where: "The Proof Strip",
        title: "Proof Before The Scroll",
        text: "“Since 2010”, “WBE · WOSB”, “Inc. 5000” and “#1 in technology” close the first screen, so an employer sees the track record while deciding whether to call.",
      },
    ],
  },
  fullPage: { screen: culturefitPage, screenAlt: "Full CultureFit Talent Partners homepage" },
  result: {
    title: ["A Website That", "Moves At Hiring Speed."],
    text: "The new site gives CultureFit a sharp first impression, a clear path for employers and candidates, and its credentials in plain sight.",
    scene: culturefitSceneIso,
    sceneAlt: "CultureFit Talent Partners pages shown in a perspective layout",
  },
  next: {
    slug: "cayman-exquisite-excursions",
    name: "Cayman Exquisite Excursions",
    line: "Booking Starts In The Hero.",
    text: "Booking starts in the hero. Excursion, date, length and guests sit above the fold, with the refund promise right under the button.",
  },
};
