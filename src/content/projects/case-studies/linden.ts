import type { CaseStudy } from "@/content/projects/caseStudies";
import lindenHero from "@/assets/case-studies/linden/hero.webp";
import lindenHeroBackdrop from "@/assets/case-studies/linden/hero-backdrop.webp";
import lindenSceneFramed from "@/assets/case-studies/linden/scene-framed.webp";
import lindenSceneIso from "@/assets/case-studies/linden/scene-iso.webp";
import lindenPage from "@/assets/projects/linden.webp";

// The Linden Yoga Studio case study: a concept design for a fictional brand (from the client's design canvas, asked by the
// client: every design is its own project). The page says so; names, people, reviews and numbers are sample content.
export const lindenCaseStudy: CaseStudy = {
  slug: "linden-yoga-studio",
  name: "Linden Yoga Studio",
  description: "A concept homepage Naxified designed for Linden Yoga Studio, a fictional Iyengar studio in Cleveland Heights, with beginners at the front.",
  title: "A Yoga Studio",
  accent: "That Welcomes Beginners.",
  lead: "Linden Yoga Studio is a fictional Iyengar yoga studio on Lee Road, Cleveland Heights, made up for this concept. We designed a homepage that welcomes beginners and shows every kind of class at a glance.",
  facts: [
    { label: "Client", value: "Linden Yoga Studio (Fictional)" },
    { label: "Industry", value: "Yoga Studio Concept" },
    { label: "Location", value: "Cleveland Heights, Ohio" },
    { label: "Services", value: "Concept Website Design" },
  ],
  scene: lindenSceneFramed,
  sceneAlt: "Linden Yoga Studio concept homepage design on a desktop screen",
  brief: {
    title: ["Make The First", "Class Feel Possible."],
    text: "Many people want to start yoga but fear they are not flexible or fit enough. The page had to make starting feel easy and safe.",
  },
  approach: {
    title: ["Start With", "The Beginners."],
    text: "We led with a beginners series, promised small classes with props for every body, and laid out six class types as round photo chips under the hero.",
  },
  decisions: {
    title: "Three Decisions",
    accent: "On The First Screen.",
    lead: "Before anyone scrolls, the Linden homepage invites beginners in, shows the kinds of class and puts its reviews beside them. Hover a decision to find it on the page.",
    path: ["Linden Yoga Studio", "Homepage", "Desktop"],
    screen: lindenHero,
    screenAlt: "The Linden Yoga Studio homepage hero, with three design decisions highlighted",
    screenWidth: 1200,
    viewHeight: 700,
    backdrop: lindenHeroBackdrop,
    layers: [
      { name: "Background Photo", kind: "image", file: "linden-hero.jpg", rect: { x: 0, y: 0, w: 1200, h: 700 } },
      { name: "Logo", kind: "image", file: "linden-logo.svg", rect: { x: 67, y: 28, w: 58, h: 26 } },
      { name: "Menu", kind: "text", rect: { x: 352, y: 32, w: 325, h: 15 } },
      { name: "Phone", kind: "text", rect: { x: 903, y: 32, w: 81, h: 15 } },
      { name: "Header Link", kind: "text", rect: { x: 1004, y: 21, w: 129, h: 38 } },
      { name: "Headline", kind: "text", rect: { x: 67, y: 187, w: 533, h: 173 } },
      { name: "Intro", kind: "text", rect: { x: 67, y: 383, w: 358, h: 72 } },
      { name: "Start The Beginners Series Button", kind: "shape", rect: { x: 67, y: 485, w: 220, h: 42 } },
      { name: "Class Types", kind: "shape", rect: { x: 55, y: 558, w: 550, h: 116 } },
      { name: "Reviews", kind: "shape", rect: { x: 861, y: 573, w: 282, h: 100 } },
    ],
    marks: [
      {
        decision: 1,
        label: "Headline",
        pin: "ps-tr",
        size: "553 × 360",
        box: { left: "4.75%", top: "25.286%", width: "46.083%", height: "51.429%" },
        crop: { width: "216.998%", left: "-10.307%", top: "-49.167%" },
      },
      {
        decision: 2,
        label: "Class Types",
        pin: "ps-t",
        size: "550 × 116",
        box: { left: "4.583%", top: "79.714%", width: "45.833%", height: "16.571%" },
        crop: { width: "218.182%", left: "-10%", top: "-481.034%" },
      },
      {
        decision: 3,
        label: "Reviews",
        pin: "ps-l",
        size: "282 × 100",
        box: { left: "71.75%", top: "81.857%", width: "23.5%", height: "14.286%" },
        crop: { width: "425.532%", left: "-305.319%", top: "-573%" },
      },
    ],
    items: [
      {
        where: "The Headline",
        title: "Strength, Not Flexibility",
        text: "“Find Strength In Stillness” sits over a calm class, with classes of twelve, props for every body and “Start The Beginners Series” as the first button.",
      },
      {
        where: "The Class Chips",
        title: "Find Your Level",
        text: "Beginners, alignment, restorative, props, pranayama and gentle sit in a row of round photos, so newcomers can find their kind of class at once.",
      },
      {
        where: "The Reviews",
        title: "Proof Beside The Classes",
        text: "4.9 from 186 Google reviews and 4.8 from 74 Facebook reviews sit in a card beside the class row.",
      },
    ],
  },
  fullPage: { screen: lindenPage, screenAlt: "Full Linden Yoga Studio concept homepage" },
  result: {
    title: ["A Studio That", "Opens The Door."],
    text: "The concept makes a first yoga class feel possible and shows every next step on one screen.",
    scene: lindenSceneIso,
    sceneAlt: "Linden Yoga Studio concept pages shown in a perspective layout",
  },
  next: {
    slug: "hollis-house-wellness",
    name: "Hollis House Wellness",
    line: "Booked In One Bar.",
    text: "An elegant serif headline and a booking bar on the photo make a historic spa easy to book.",
  },
};
