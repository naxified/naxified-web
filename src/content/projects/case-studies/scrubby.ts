import type { CaseStudy } from "@/content/projects/caseStudies";
import scrubbyHero from "@/assets/case-studies/scrubby/hero.webp";
import scrubbyHeroBackdrop from "@/assets/case-studies/scrubby/hero-backdrop.webp";
import scrubbySceneFramed from "@/assets/case-studies/scrubby/scene-framed.webp";
import scrubbySceneIso from "@/assets/case-studies/scrubby/scene-iso.webp";
import scrubbyPage from "@/assets/projects/scrubby.webp";

// The Scrubby Dubby Doo case study, in the shape of the GPA LLP one (asked by the client: every project gets the
// same page). Only what the screenshots show; no results, quotes or years until the client supplies them.
export const scrubbyCaseStudy: CaseStudy = {
  slug: "scrubby-dubby-doo",
  name: "Scrubby Dubby Doo",
  description:
    "How Naxified designed a website for Scrubby Dubby Doo, a mobile dog groomer in the Santa Clarita Valley, that keeps booking a groom within easy reach.",
  title: "Selling A Salon",
  accent: "On Wheels.",
  lead: "Scrubby Dubby Doo is a mobile dog grooming service in the Santa Clarita Valley, California. We designed a bright, playful website that keeps the booking button within reach on every screen.",
  facts: [
    { label: "Client", value: "Scrubby Dubby Doo" },
    { label: "Industry", value: "Mobile Pet Grooming" },
    { label: "Location", value: "Santa Clarita Valley, California" },
    { label: "Services", value: "Website Design" },
  ],
  scene: scrubbySceneFramed,
  sceneAlt: "Scrubby Dubby Doo homepage design on a desktop screen",
  brief: {
    title: ["Win Trust", "At The Curb."],
    text: "Pet owners have to trust a stranger’s van with their dog before they book. The site had to show the people, the van and the reviews, then make booking or calling feel effortless.",
  },
  approach: {
    title: ["Let The Van", "Do The Talking."],
    text: "We built the hero around a real photo of the van and its groomers, with a warm, friendly voice in the copy. Section after section ends with the same orange booking button, with a call or text option beside it.",
  },
  decisions: {
    title: "Three Decisions",
    accent: "On The First Screen.",
    lead: "Before anyone scrolls, the Scrubby Dubby Doo homepage promises grooming at the door, puts booking in two places and answers the practical questions. Hover a decision to find it on the page.",
    path: ["Scrubby Dubby Doo", "Homepage", "Desktop"],
    screen: scrubbyHero,
    screenAlt: "The Scrubby Dubby Doo homepage hero, with three design decisions highlighted",
    screenWidth: 1200,
    viewHeight: 760,
    backdrop: scrubbyHeroBackdrop,
    layers: [
      { name: "Background Photo", kind: "image", file: "hero-photo.jpg", rect: { x: 0, y: 0, w: 1200, h: 760 } },
      { name: "Service Area", kind: "text", rect: { x: 106, y: 7, w: 291, h: 20 } },
      { name: "Hours", kind: "text", rect: { x: 416, y: 7, w: 190, h: 20 } },
      { name: "Phone And Socials", kind: "text", rect: { x: 927, y: 6, w: 170, h: 22 } },
      { name: "Header Bar", kind: "shape", rect: { x: 105, y: 47, w: 991, h: 59 } },
      { name: "Logo", kind: "image", file: "scrubby-logo.png", rect: { x: 122, y: 54, w: 79, h: 46 } },
      { name: "Menu", kind: "text", rect: { x: 294, y: 66, w: 422, h: 24 } },
      { name: "Phone Number", kind: "text", rect: { x: 809, y: 57, w: 147, h: 40 } },
      { name: "Book Now Button", kind: "shape", rect: { x: 963, y: 54, w: 126, h: 46 } },
      { name: "Rating Badge", kind: "shape", rect: { x: 105, y: 294, w: 288, h: 32 } },
      { name: "Headline", kind: "text", rect: { x: 104, y: 352, w: 450, h: 68 } },
      { name: "Headline, Line 2", kind: "text", rect: { x: 104, y: 420, w: 640, h: 67 } },
      { name: "Headline, Line 3", kind: "text", rect: { x: 102, y: 487, w: 272, h: 66 } },
      { name: "Intro", kind: "text", rect: { x: 104, y: 574, w: 474, h: 50 } },
      { name: "Booking Button", kind: "shape", rect: { x: 104, y: 647, w: 244, h: 55 } },
      { name: "Call Button", kind: "shape", rect: { x: 352, y: 647, w: 202, h: 55 } },
      { name: "Info Card", kind: "shape", rect: { x: 807, y: 488, w: 289, h: 214 } },
    ],
    marks: [
      {
        decision: 1,
        label: "Headline",
        pin: "ps-tr",
        size: "670 × 230",
        box: { left: "7.333%", top: "44.474%", width: "55.833%", height: "30.263%" },
        crop: { width: "179.104%", left: "-13.134%", top: "-146.957%" },
      },
      {
        decision: 2,
        label: "Book Or Call",
        pin: "ps-t",
        size: "478 × 82",
        box: { left: "7.5%", top: "83.421%", width: "39.833%", height: "10.789%" },
        crop: { width: "251.046%", left: "-18.828%", top: "-773.171%" },
      },
      {
        decision: 2,
        pin: "ps-l",
        size: "148 × 66",
        box: { left: "79.333%", top: "5.789%", width: "12.333%", height: "8.684%" },
        crop: { width: "810.811%", left: "-643.243%", top: "-66.667%" },
      },
      {
        decision: 3,
        label: "Info Card",
        pin: "ps-t",
        size: "316 × 242",
        box: { left: "66.167%", top: "62.368%", width: "26.333%", height: "31.842%" },
        crop: { width: "379.747%", left: "-251.266%", top: "-195.868%" },
      },
    ],
    items: [
      {
        where: "The Headline",
        title: "The Promise, In Plain Words",
        text: "“Professional dog grooming that comes to your door.” The last words turn light blue over a photo of the real van and its groomers, so the convenience is shown as well as said.",
      },
      {
        where: "The Booking Buttons",
        title: "Book Or Call, Always",
        text: "An orange “Book now” sits in the header and “Book an appointment” leads the hero, with “Call (661) 441-DOGS” beside it for owners who would rather talk first.",
      },
      {
        where: "The Info Card",
        title: "Answers Before The Ask",
        text: "A white card lists the “Service area”, the “Hours” and “Your groomers”, “Sadie & Alli”, so owners know the van reaches them and who will meet their dog.",
      },
    ],
  },
  fullPage: { screen: scrubbyPage, screenAlt: "Full Scrubby Dubby Doo homepage" },
  result: {
    title: ["A Website That", "Books The Groom."],
    text: "The new site gives Scrubby Dubby Doo a friendly first impression, the practical answers up front and a booking button that is never out of reach.",
    scene: scrubbySceneIso,
    sceneAlt: "Scrubby Dubby Doo pages shown in a perspective layout",
  },
  next: {
    slug: "cleaning-canines",
    name: "Cleaning Canines",
    line: "Where And How, Up Front.",
    text: "Service areas and booking are answered on the first screen, where mobile groomers lose most visitors.",
  },
};
