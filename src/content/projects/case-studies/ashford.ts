import type { CaseStudy } from "@/content/projects/caseStudies";
import ashfordHero from "@/assets/case-studies/ashford/hero.webp";
import ashfordHeroBackdrop from "@/assets/case-studies/ashford/hero-backdrop.webp";
import ashfordSceneFramed from "@/assets/case-studies/ashford/scene-framed.webp";
import ashfordSceneIso from "@/assets/case-studies/ashford/scene-iso.webp";
import ashfordPage from "@/assets/projects/ashford.webp";

// The Ashford Whole Life Clinic case study: a concept design for a fictional brand (from the client's design canvas, asked by the
// client: every design is its own project). The page says so; names, people, reviews and numbers are sample content.
export const ashfordCaseStudy: CaseStudy = {
  slug: "ashford-whole-life-clinic",
  name: "Ashford Whole Life Clinic",
  description: "A concept homepage Naxified designed for Ashford Whole Life Clinic, a fictional acupuncture clinic in Kirkland, quiet, warm and easy to trust.",
  title: "An Acupuncture Clinic",
  accent: "That Starts By Listening.",
  lead: "Ashford Whole Life Clinic is a fictional acupuncture clinic in Kirkland, Washington, made up for this concept. We designed a quiet, monochrome homepage with one warm photo and two plain promises.",
  facts: [
    { label: "Client", value: "Ashford Whole Life Clinic (Fictional)" },
    { label: "Industry", value: "Acupuncture Concept" },
    { label: "Location", value: "Kirkland, Washington" },
    { label: "Services", value: "Concept Website Design" },
  ],
  scene: ashfordSceneFramed,
  sceneAlt: "Ashford Whole Life Clinic concept homepage design on a desktop screen",
  brief: {
    title: ["Calm Nerves", "About Needles."],
    text: "New patients are curious about acupuncture but unsure about cost and who will treat them. The page had to feel calm and answer both.",
  },
  approach: {
    title: ["Say Less,", "Promise Clearly."],
    text: "We kept the page almost silent: one photo, a short headline, one button and two promises about licensed practitioners and insurance, with the clinic’s name set huge across the bottom.",
  },
  decisions: {
    title: "Three Decisions",
    accent: "On The First Screen.",
    lead: "Before anyone scrolls, the Ashford homepage makes a gentle promise, answers two worries and shows its reviews. Hover a decision to find it on the page.",
    path: ["Ashford Whole Life Clinic", "Homepage", "Desktop"],
    screen: ashfordHero,
    screenAlt: "The Ashford Whole Life Clinic homepage hero, with three design decisions highlighted",
    screenWidth: 1200,
    viewHeight: 717,
    backdrop: ashfordHeroBackdrop,
    layers: [
      { name: "Background Photo", kind: "image", file: "ashford-hero.jpg", rect: { x: 0, y: 0, w: 1200, h: 717 } },
      { name: "Logo", kind: "image", file: "ashford-logo.svg", rect: { x: 67, y: 28, w: 349, h: 22 } },
      { name: "Menu", kind: "text", rect: { x: 416, y: 32, w: 368, h: 14 } },
      { name: "Book A Visit Button", kind: "shape", rect: { x: 1018, y: 20, w: 116, h: 37 } },
      { name: "Reviews", kind: "shape", rect: { x: 940, y: 87, w: 203, h: 57 } },
      { name: "Headline", kind: "text", rect: { x: 67, y: 163, w: 467, h: 72 } },
      { name: "Book Your First Visit Button", kind: "shape", rect: { x: 67, y: 258, w: 155, h: 37 } },
      { name: "Two Promises", kind: "shape", rect: { x: 95, y: 313, w: 215, h: 140 } },
    ],
    marks: [
      {
        decision: 1,
        label: "Headline",
        pin: "ps-tr",
        size: "487 × 152",
        box: { left: "4.75%", top: "21.339%", width: "40.583%", height: "21.199%" },
        crop: { width: "246.407%", left: "-11.704%", top: "-100.658%" },
      },
      {
        decision: 2,
        label: "Two Promises",
        pin: "ps-t",
        size: "215 × 140",
        box: { left: "7.917%", top: "43.654%", width: "17.917%", height: "19.526%" },
        crop: { width: "558.14%", left: "-44.186%", top: "-223.571%" },
      },
      {
        decision: 3,
        label: "Reviews",
        pin: "ps-l",
        size: "203 × 57",
        box: { left: "78.333%", top: "12.134%", width: "16.917%", height: "7.95%" },
        crop: { width: "591.133%", left: "-463.054%", top: "-152.632%" },
      },
    ],
    items: [
      {
        where: "The Headline",
        title: "A Gentle Promise",
        text: "“Care That Starts By Listening” sits over a warm photo of a patient at rest, with “Book Your First Visit” right under it.",
      },
      {
        where: "The Two Promises",
        title: "Two Worries, Answered",
        text: "Licensed acupuncturists, all three licensed in Washington State, and insurance billed, with the copay confirmed in writing before you arrive.",
      },
      {
        where: "The Reviews",
        title: "Proof In The Corner",
        text: "4.9 on Google from 318 reviews and 5.0 on Facebook sit quietly under the booking button in the header.",
      },
    ],
  },
  fullPage: { screen: ashfordPage, screenAlt: "Full Ashford Whole Life Clinic concept homepage" },
  result: {
    title: ["A Clinic That Feels", "Like The Treatment."],
    text: "The concept keeps the page as calm as the room and still answers what a new patient needs to know.",
    scene: ashfordSceneIso,
    sceneAlt: "Ashford Whole Life Clinic concept pages shown in a perspective layout",
  },
  next: {
    slug: "linden-yoga-studio",
    name: "Linden Yoga Studio",
    line: "That Welcomes Beginners.",
    text: "A beginners series leads the hero, and a row of class types lets newcomers find their level in one glance.",
  },
};
