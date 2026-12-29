import type { StaticImageData } from "next/image";
import reviewersRcsmit09 from "@/assets/home/reviewers/rcsmit09.webp";
import { TEAM } from "@/content/about/team";

// A Real Team Behind Your Clients: the Partnership artboard's row of faces (the About page's team, in the
// artboard's order), the four figures and the review beside them.
const FACE_ORDER = [
  "Habibullah Mahmud",
  "Sharmin Akter",
  "Mohammad Rakib",
  "Mohammad Tamim",
  "Afsar Uddin",
  "Arif Rahman",
  "Khaled Mahmud",
  "Saied Mahmood",
  "Tazul Islam",
];

export const PARTNER_FACES = FACE_ORDER.flatMap((name) => TEAM.filter((member) => member.name === name));

// `from` is where the count starts (a year counts up from a nearby year, not from zero); `plus` marks an "at
// least" figure (130+).
export const PARTNER_STATS: { value: number; from: number; plus?: boolean; label: string }[] = [
  { value: 2020, from: 2000, label: "Building brands and websites since" },
  { value: 130, from: 0, plus: true, label: "Five-star reviews from clients" },
  { value: 6, from: 0, label: "Countries our clients work from" },
  { value: 6, from: 0, label: "Services under one roof" },
];

export const PARTNER_REVIEW: { quote: string; name: string; photo: StaticImageData } = {
  quote:
    "“Naxified is a true gem in the world of website design, delivering work that’s not just visually appealing but meticulous in detail … His proactive communication … and punctuality in delivery are unparalleled.”",
  name: "rcsmit09",
  photo: reviewersRcsmit09,
};
