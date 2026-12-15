import type { CaseStudy } from "@/content/projects/caseStudies";
import delmarHero from "@/assets/case-studies/delmar/hero.webp";
import delmarHeroBackdrop from "@/assets/case-studies/delmar/hero-backdrop.webp";
import delmarSceneFramed from "@/assets/case-studies/delmar/scene-framed.webp";
import delmarSceneIso from "@/assets/case-studies/delmar/scene-iso.webp";
import delmarPage from "@/assets/projects/delmar.webp";

// The Delmar Nutrition Co. case study: a concept design for a fictional brand (from the client's design canvas, asked by the
// client: every design is its own project). The page says so; names, people, reviews and numbers are sample content.
export const delmarCaseStudy: CaseStudy = {
  slug: "delmar-nutrition-co",
  name: "Delmar Nutrition Co.",
  description: "A concept homepage Naxified designed for Delmar Nutrition Co., a fictional dietitian practice in Carlsbad, that shows results on the photo.",
  title: "Dietitian Care",
  accent: "With Results On Show.",
  lead: "Delmar Nutrition Co. is a fictional registered dietitian practice in Carlsbad Village, California, made up for this concept. We designed a homepage that shows what changes for clients before it asks for a call.",
  facts: [
    { label: "Client", value: "Delmar Nutrition Co. (Fictional)" },
    { label: "Industry", value: "Nutrition Concept" },
    { label: "Location", value: "Carlsbad, California" },
    { label: "Services", value: "Concept Website Design" },
  ],
  scene: delmarSceneFramed,
  sceneAlt: "Delmar Nutrition Co. concept homepage design on a desktop screen",
  brief: {
    title: ["Show What", "Gets Better."],
    text: "People with gut or hormone trouble have often tried everything. The page had to show real change, not another diet.",
  },
  approach: {
    title: ["Put The Results", "On The Photo."],
    text: "We floated two small result cards on the hero, less bloating by week 12 and twice the afternoon energy, and offered a free 20-minute call as the only ask.",
  },
  decisions: {
    title: "Three Decisions",
    accent: "On The First Screen.",
    lead: "Before anyone scrolls, the Delmar homepage names the feeling, shows client results and offers a free call. Hover a decision to find it on the page.",
    path: ["Delmar Nutrition Co.", "Homepage", "Desktop"],
    screen: delmarHero,
    screenAlt: "The Delmar Nutrition Co. homepage hero, with three design decisions highlighted",
    screenWidth: 1200,
    viewHeight: 683,
    backdrop: delmarHeroBackdrop,
    layers: [
      { name: "Background Photo", kind: "image", file: "delmar-hero.jpg", rect: { x: 0, y: 0, w: 1200, h: 683 } },
      { name: "Logo", kind: "image", file: "delmar-logo.svg", rect: { x: 93, y: 29, w: 54, h: 16 } },
      { name: "Menu", kind: "text", rect: { x: 268, y: 23, w: 398, h: 27 } },
      { name: "Phone", kind: "text", rect: { x: 884, y: 29, w: 82, h: 16 } },
      { name: "Header Link", kind: "text", rect: { x: 986, y: 19, w: 121, h: 35 } },
      { name: "Results", kind: "shape", rect: { x: 83, y: 187, w: 198, h: 102 } },
      { name: "Headline", kind: "text", rect: { x: 93, y: 351, w: 1013, h: 153 } },
      { name: "Result Card", kind: "shape", rect: { x: 798, y: 393, w: 207, h: 78 } },
      { name: "Intro", kind: "text", rect: { x: 93, y: 522, w: 417, h: 44 } },
      { name: "Free Call", kind: "shape", rect: { x: 83, y: 582, w: 603, h: 62 } },
    ],
    marks: [
      {
        decision: 1,
        label: "Headline",
        pin: "ps-tr",
        size: "467 × 237",
        box: { left: "6.917%", top: "49.927%", width: "38.917%", height: "34.7%" },
        crop: { width: "256.959%", left: "-17.773%", top: "-143.882%" },
      },
      {
        decision: 2,
        label: "Results",
        pin: "ps-t",
        size: "198 × 102",
        box: { left: "6.917%", top: "27.379%", width: "16.5%", height: "14.934%" },
        crop: { width: "606.061%", left: "-41.919%", top: "-183.333%" },
      },
      {
        decision: 2,
        pin: "ps-l",
        size: "207 × 78",
        box: { left: "66.5%", top: "57.54%", width: "17.25%", height: "11.42%" },
        crop: { width: "579.71%", left: "-385.507%", top: "-503.846%" },
      },
      {
        decision: 3,
        label: "Free Call",
        pin: "ps-t",
        size: "603 × 62",
        box: { left: "6.917%", top: "85.212%", width: "50.25%", height: "9.078%" },
        crop: { width: "199.005%", left: "-13.765%", top: "-938.71%" },
      },
    ],
    items: [
      {
        where: "The Headline",
        title: "The Feeling, Not The Diet",
        text: "“Calm Gut, Steady Days” names how clients want to feel, with a line about gut health, PCOS and hormones, in Carlsbad Village or by video.",
      },
      {
        where: "The Result Cards",
        title: "Results You Can See",
        text: "Two cards float on the photo: 70% less bloating for gut repair clients by week 12, and twice the afternoon energy, self-rated.",
      },
      {
        where: "The Free Call",
        title: "Free To Start",
        text: "“Book Free 20-Min Call” sits under the intro with 4.9 on Google from 212 reviews and 5.0 on Facebook beside it.",
      },
    ],
  },
  fullPage: { screen: delmarPage, screenAlt: "Full Delmar Nutrition Co. concept homepage" },
  result: {
    title: ["A Practice That", "Shows The Change."],
    text: "The concept leads with how clients feel after, and makes the first call free and easy.",
    scene: delmarSceneIso,
    sceneAlt: "Delmar Nutrition Co. concept pages shown in a perspective layout",
  },
  next: {
    slug: "brennan-physical-therapy",
    name: "Brennan Physical Therapy",
    line: "Built Around The Comeback.",
    text: "A bold “Back To Sport” headline, a strength chart beside the photo and one Doctor of PT from first visit to cleared.",
  },
};
