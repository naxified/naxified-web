import type { CaseStudy } from "@/content/projects/caseStudies";
import marlowHero from "@/assets/case-studies/marlow/hero.webp";
import marlowHeroBackdrop from "@/assets/case-studies/marlow/hero-backdrop.webp";
import marlowSceneFramed from "@/assets/case-studies/marlow/scene-framed.webp";
import marlowSceneIso from "@/assets/case-studies/marlow/scene-iso.webp";
import marlowPage from "@/assets/projects/marlow.webp";

// The Marlow Family Counseling case study: a concept design for a fictional brand (from the client's design canvas, asked by the
// client: every design is its own project). The page says so; names, people, reviews and numbers are sample content.
export const marlowCaseStudy: CaseStudy = {
  slug: "marlow-family-counseling",
  name: "Marlow Family Counseling",
  description: "A concept homepage Naxified designed for Marlow Family Counseling, a fictional practice in Allen, Texas, that asks who you are here for.",
  title: "Family Counseling",
  accent: "That Asks Who It Is For.",
  lead: "Marlow Family Counseling is a fictional practice in Allen, Texas, made up for this concept. We designed a homepage that helps parents, teens and couples each find their own way in from the first screen.",
  facts: [
    { label: "Client", value: "Marlow Family Counseling (Fictional)" },
    { label: "Industry", value: "Counseling Concept" },
    { label: "Location", value: "Allen, Texas" },
    { label: "Services", value: "Concept Website Design" },
  ],
  scene: marlowSceneFramed,
  sceneAlt: "Marlow Family Counseling concept homepage design on a desktop screen",
  brief: {
    title: ["One Practice,", "Many Kinds Of Help."],
    text: "Kids, teens, couples and whole families all need different things. The page had to welcome each of them without a long menu.",
  },
  approach: {
    title: ["Ask One", "Simple Question."],
    text: "We set a warm photo of a parent and child behind the headline and asked “Who are you here for?” in a bar at the bottom of the hero, with four answers as buttons.",
  },
  decisions: {
    title: "Three Decisions",
    accent: "On The First Screen.",
    lead: "Before anyone scrolls, the Marlow homepage welcomes every family, offers a free call and asks who you are here for. Hover a decision to find it on the page.",
    path: ["Marlow Family Counseling", "Homepage", "Desktop"],
    screen: marlowHero,
    screenAlt: "The Marlow Family Counseling homepage hero, with three design decisions highlighted",
    screenWidth: 1200,
    viewHeight: 700,
    backdrop: marlowHeroBackdrop,
    layers: [
      { name: "Background Photo", kind: "image", file: "marlow-hero.jpg", rect: { x: 0, y: 0, w: 1200, h: 700 } },
      { name: "Logo", kind: "image", file: "marlow-logo.svg", rect: { x: 83, y: 22, w: 139, h: 38 } },
      { name: "Menu", kind: "text", rect: { x: 353, y: 32, w: 363, h: 17 } },
      { name: "Phone", kind: "text", rect: { x: 848, y: 32, w: 92, h: 17 } },
      { name: "Book A Free Call Button", kind: "shape", rect: { x: 959, y: 22, w: 158, h: 38 } },
      { name: "Headline", kind: "text", rect: { x: 83, y: 308, w: 767, h: 153 } },
      { name: "Intro", kind: "text", rect: { x: 83, y: 485, w: 400, h: 72 } },
      { name: "Free Call", kind: "shape", rect: { x: 507, y: 488, w: 323, h: 67 } },
      { name: "Who Are You Here For", kind: "shape", rect: { x: 73, y: 593, w: 1053, h: 87 } },
    ],
    marks: [
      {
        decision: 1,
        label: "Headline",
        pin: "ps-tr",
        size: "787 × 268",
        box: { left: "6.083%", top: "42.571%", width: "65.583%", height: "38.286%" },
        crop: { width: "152.478%", left: "-9.276%", top: "-111.194%" },
      },
      {
        decision: 2,
        label: "Free Call",
        pin: "ps-t",
        size: "323 × 67",
        box: { left: "42.25%", top: "69.714%", width: "26.917%", height: "9.571%" },
        crop: { width: "371.517%", left: "-156.966%", top: "-728.358%" },
      },
      {
        decision: 3,
        label: "Who Are You Here For",
        pin: "ps-t",
        size: "1053 × 87",
        box: { left: "6.083%", top: "84.714%", width: "87.75%", height: "12.429%" },
        crop: { width: "113.96%", left: "-6.933%", top: "-681.609%" },
      },
    ],
    items: [
      {
        where: "The Headline",
        title: "Every Family, By Name",
        text: "“Counseling For Every Family In Allen” sits on a warm photo of a parent and child, with a line about play therapy, teens, couples and telehealth anywhere in Texas.",
      },
      {
        where: "The Free Call",
        title: "Free To Ask First",
        text: "“Book A Free 15-Min Call” sits beside the intro, with “See Fees” right next to it, so cost is never a hidden worry.",
      },
      {
        where: "The Question Bar",
        title: "Pick Who It Is For",
        text: "A bar asks “Who are you here for?” and answers with four buttons, kids, teens, couples and families, each opening its own page.",
      },
    ],
  },
  fullPage: { screen: marlowPage, screenAlt: "Full Marlow Family Counseling concept homepage" },
  result: {
    title: ["A Practice That", "Meets Each Family."],
    text: "The concept lets every kind of visitor find their own path from one question on the first screen.",
    scene: marlowSceneIso,
    sceneAlt: "Marlow Family Counseling concept pages shown in a perspective layout",
  },
  next: {
    slug: "whitcombe-massage-clinic",
    name: "Whitcombe Massage Clinic",
    line: "With The Billing Solved.",
    text: "The headline promises direct billing, a card shows today’s next opening and the insurers sit in a row below.",
  },
};
