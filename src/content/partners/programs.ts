import { ROUTES } from "@/lib/routes";

// The two partner programs, as the Partnership artboard's "Pick The Way" cards present them. The key is what the
// application form sends; `cta` is the card's button, which opens the form with this program chosen.
export type ProgramKey = "white-label" | "affiliate";

export type PartnerProgram = {
  key: ProgramKey;
  number: string;
  // the sprite icon (#i-...)
  icon: string;
  name: string;
  // the card's heading, line by line
  title: [string, string];
  description: string;
  checks: string[];
  earn: string;
  bestFor: string[];
  cta: string;
};

export const PARTNER_PROGRAMS: [PartnerProgram, PartnerProgram] = [
  {
    key: "white-label",
    number: "01",
    icon: "briefcase",
    name: "White Label Partner",
    title: ["Sell Our Work", "As Your Own."],
    description: "For agencies, freelancers and consultants who want to offer more services without hiring a bigger team.",
    checks: [
      "Partner rates below our retail prices",
      "Your logo on everything your client sees",
      "You own the client and set the final price",
      "A project manager in a shared Slack channel",
    ],
    earn: "Your margin on every project",
    bestFor: ["Design Agencies", "Marketing Agencies", "Freelancers", "Consultants"],
    cta: "Apply As A White Label Partner",
  },
  {
    key: "affiliate",
    number: "02",
    icon: "handshake",
    name: "Affiliate Partner",
    title: ["Refer A Client.", "Earn 20%."],
    description: "For consultants, coaches, creators and past clients who know a business that needs a better brand, website or more leads.",
    checks: [
      "20% of your client's first project",
      "Share your own link, or send a quick email intro",
      "We sell, deliver and support the client",
      "Paid 30 days after your client pays",
    ],
    earn: "20% commission, with no work after the intro",
    bestFor: ["Consultants", "Coaches", "Creators", "Past Clients"],
    cta: "Join The Affiliate Program",
  },
];

// A program's name from its key, as the page and the application's email name it.
export function programName(key: ProgramKey): string {
  return PARTNER_PROGRAMS.find((program) => program.key === key)?.name ?? key;
}

// The services strip under the cards: all seven are open to both programs.
export const PARTNER_SERVICES: { name: string; icon: string; href: string }[] = [
  { name: "Brand Identity Design", icon: "palette", href: ROUTES.service.brand },
  { name: "Website Design", icon: "pen-tool", href: ROUTES.service.uiUx },
  { name: "Website Development", icon: "code-xml", href: ROUTES.service.development },
  { name: "E-commerce Development", icon: "cart", href: ROUTES.service.ecommerce },
  { name: "Search Engine Optimization", icon: "search", href: ROUTES.service.seo },
  { name: "Answer Engine Optimization", icon: "message-circle", href: ROUTES.service.aeo },
  { name: "AI Automation", icon: "bot", href: ROUTES.service.automation },
];
