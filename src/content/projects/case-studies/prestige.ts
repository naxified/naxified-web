import type { CaseStudy } from "@/content/projects/caseStudies";
import prestigeHero from "@/assets/case-studies/prestige/hero.webp";
import prestigeHeroBackdrop from "@/assets/case-studies/prestige/hero-backdrop.webp";
import prestigeSceneFramed from "@/assets/case-studies/prestige/scene-framed.webp";
import prestigeSceneIso from "@/assets/case-studies/prestige/scene-iso.webp";
import prestigePage from "@/assets/projects/prestige.webp";

// The Prestige Staffing case study, in the shape of the GPA LLP one (asked by the client: every project gets the
// same page). Only what the screenshots show; no results, quotes or years until the client supplies them.
export const prestigeCaseStudy: CaseStudy = {
  slug: "prestige-staffing",
  name: "Prestige Staffing",
  description:
    "How Naxified designed a website for Prestige Staffing, a national staffing agency, that splits job seekers and employers right at the search bar.",
  title: "Splitting Two Audiences",
  accent: "At The Search Bar.",
  lead: "Prestige Staffing is a national staffing agency, founded in Atlanta in 1999, that places candidates in IT, healthcare, accounting and finance. We designed a website that lets job seekers and employers each find their own way from the first screen.",
  facts: [
    { label: "Client", value: "Prestige Staffing" },
    { label: "Industry", value: "National Staffing" },
    { label: "Location", value: "United States" },
    { label: "Services", value: "Website Design" },
  ],
  scene: prestigeSceneFramed,
  sceneAlt: "Prestige Staffing homepage design on a desktop screen",
  brief: {
    title: ["Win Employers,", "Serve Job Seekers."],
    text: "A national staffing agency speaks to companies that need talent and to people who need work. The site had to show the agency’s standing to employers while getting candidates to open roles fast.",
  },
  approach: {
    title: ["Lead With Standing,", "Then Split The Path."],
    text: "We opened with the agency’s history and its Best of Staffing awards, then let each visitor choose: search for jobs or hire talent. Further down, the numbers, the client logos and the agency’s story back up that first impression.",
  },
  decisions: {
    title: "Three Decisions",
    accent: "On The First Screen.",
    lead: "Before anyone scrolls, the Prestige Staffing homepage states its experience, lets job seekers and employers split at the search bar and backs it all with an award. Hover a decision to find it on the page.",
    path: ["Prestige Staffing", "Homepage", "Desktop"],
    screen: prestigeHero,
    screenAlt: "The Prestige Staffing homepage hero, with three design decisions highlighted",
    screenWidth: 1200,
    viewHeight: 780,
    backdrop: prestigeHeroBackdrop,
    layers: [
      { name: "Background Photo", kind: "image", file: "hero-photo.jpg", rect: { x: 0, y: 0, w: 1200, h: 780 } },
      { name: "Office Cities", kind: "text", rect: { x: 51, y: 9, w: 367, h: 17 } },
      { name: "Phone Number", kind: "text", rect: { x: 961, y: 9, w: 85, h: 17 } },
      { name: "Timesheet Login", kind: "text", rect: { x: 1062, y: 9, w: 87, h: 17 } },
      { name: "Divider", kind: "text", rect: { x: 52, y: 31, w: 1096, h: 5 } },
      { name: "Logo", kind: "image", file: "prestige-staffing-logo.svg", rect: { x: 51, y: 57, w: 139, h: 40 } },
      { name: "Menu", kind: "text", rect: { x: 272, y: 69, w: 634, h: 19 } },
      { name: "Search Jobs Button", kind: "shape", rect: { x: 987, y: 52, w: 162, h: 51 } },
      { name: "Eyebrow", kind: "text", rect: { x: 51, y: 249, w: 291, h: 15 } },
      { name: "Headline", kind: "text", rect: { x: 53, y: 293, w: 453, h: 66 } },
      { name: "Headline, Line 2", kind: "text", rect: { x: 56, y: 366, w: 772, h: 74 } },
      { name: "Intro", kind: "text", rect: { x: 51, y: 474, w: 505, h: 72 } },
      { name: "Search Jobs Button", kind: "shape", rect: { x: 51, y: 576, w: 161, h: 51 } },
      { name: "Hire Talent Button", kind: "shape", rect: { x: 219, y: 576, w: 153, h: 51 } },
      { name: "Award Card", kind: "shape", rect: { x: 855, y: 408, w: 293, h: 219 } },
      { name: "Job Seeker Tab", kind: "shape", rect: { x: 51, y: 671, w: 156, h: 42 } },
      { name: "Hiring Tab", kind: "shape", rect: { x: 205, y: 671, w: 132, h: 42 } },
      { name: "Search Bar", kind: "shape", rect: { x: 51, y: 709, w: 920, h: 71 } },
      { name: "Search Button", kind: "shape", rect: { x: 969, y: 709, w: 180, h: 71 } },
    ],
    marks: [
      {
        decision: 1,
        label: "Headline",
        pin: "ps-t",
        size: "798 × 216",
        box: { left: "3.333%", top: "30.256%", width: "66.5%", height: "27.692%" },
        crop: { width: "150.376%", left: "-5.013%", top: "-109.259%" },
      },
      {
        decision: 2,
        label: "Two Paths",
        pin: "ps-tr",
        size: "344 × 72",
        box: { left: "3.333%", top: "72.564%", width: "28.667%", height: "9.231%" },
        crop: { width: "348.837%", left: "-11.628%", top: "-786.111%" },
      },
      {
        decision: 2,
        pin: "ps-t",
        size: "1120 × 120",
        box: { left: "3.333%", top: "84.615%", width: "93.333%", height: "15.385%" },
        crop: { width: "107.143%", left: "-3.571%", top: "-550%" },
      },
      {
        decision: 3,
        label: "Award Card",
        pin: "ps-t",
        size: "315 × 243",
        box: { left: "70.417%", top: "50.769%", width: "26.25%", height: "31.154%" },
        crop: { width: "380.952%", left: "-268.254%", top: "-162.963%" },
      },
    ],
    items: [
      {
        where: "The Headline",
        title: "History As The Promise",
        text: "“Your human resource since 1999.” The year turns light blue, and “Award-winning national staffing” sits above it, so experience is the first thing employers and candidates read.",
      },
      {
        where: "The Split Search",
        title: "Two Doors, No Detours",
        text: "“Search jobs” and “Hire talent” sit side by side, and the search bar below opens on “I’m looking for a job” and “I’m hiring talent”, so neither audience scrolls past content meant for the other.",
      },
      {
        where: "The Award Card",
        title: "Proof Beside The Promise",
        text: "The Best of Staffing badges and “Top 2% of staffing agencies in North America” sit right beside the headline, so the claim has outside proof before anyone clicks.",
      },
    ],
  },
  fullPage: { screen: prestigePage, screenAlt: "Full Prestige Staffing homepage" },
  result: {
    title: ["A Website That", "Works For Both Sides."],
    text: "The new site gives Prestige Staffing a confident first impression, a clear path for each audience and proof placed where visitors decide.",
    scene: prestigeSceneIso,
    sceneAlt: "Prestige Staffing pages shown in a perspective layout",
  },
  next: {
    slug: "warren-averett",
    name: "Warren Averett",
    line: "Three Doors, One Firm.",
    text: "Industries and services are split in the navigation, so every type of client finds their own way in.",
  },
};
