import type { StaticImageData } from "next/image";
import { SERVICE_GROUPS } from "@/content/services/catalog";
import { ROUTES } from "@/lib/routes";

// Site navigation, shared by the desktop Services menu and the phone and tablet menu. The header follows
// the same order.
export type NavLink = { label: string; href: string };

// A service as the menus show it: its sprite icon (#i-...), the one line under its name, and, from the
// services overview (catalog.ts), its picture, its longer pitch and what it covers.
export type ServiceNavLink = NavLink & {
  icon: string;
  line: string;
  pitch: string;
  chips: string[];
  image: StaticImageData;
};

export type ServiceGroup = {
  title: string;
  icon: string;
  // how the work runs, from the FAQ ("How long does a project take?"); no prices: every project is quoted
  pace: string;
  links: ServiceNavLink[];
};

export const MAIN_NAV: NavLink[] = [
  { label: "Home", href: ROUTES.home },
  { label: "Projects", href: ROUTES.projects },
  { label: "Reviews", href: ROUTES.reviews },
  { label: "About Us", href: ROUTES.about },
  { label: "Contact Us", href: ROUTES.contact },
];

const OVERVIEW = SERVICE_GROUPS.flatMap((group) => group.services);

function service(label: string, href: string, icon: string, line: string): ServiceNavLink {
  const entry = OVERVIEW.find((item) => item.href === href);
  if (!entry) throw new Error(`No services overview entry for ${href}`);
  return { label, href, icon, line, pitch: entry.line, chips: entry.chips, image: entry.image };
}

const WEEKS = "A few weeks from approved scope to launch";
const MONTHLY = "Keeps improving month by month";

export const SERVICE_NAV: ServiceGroup[] = [
  {
    title: "Design",
    icon: "pen-tool",
    pace: WEEKS,
    links: [
      service("Brand Identity Design", ROUTES.service.brand, "palette", "Logos and brand systems people remember."),
      service("Website UI/UX Design", ROUTES.service.uiUx, "pen-tool", "Websites people understand at a glance."),
    ],
  },
  {
    title: "Development",
    icon: "code-xml",
    pace: WEEKS,
    links: [
      service("Website Development", ROUTES.service.development, "code-xml", "Fast sites your team can edit."),
      service("E-commerce Development", ROUTES.service.ecommerce, "cart", "Online stores built to sell."),
    ],
  },
  {
    title: "Growth & Optimization",
    icon: "search",
    pace: MONTHLY,
    links: [
      service("SEO & AEO", ROUTES.service.seo, "search", "Found on Google and in AI answers."),
      service("AI Automation", ROUTES.service.automation, "bot", "Every lead answered, day and night."),
    ],
  },
];
