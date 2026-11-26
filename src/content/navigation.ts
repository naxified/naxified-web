import { ROUTES } from "@/lib/routes";

// Site navigation, shared by the desktop Services menu and the phone and tablet menu. The header follows
// the same order.
export type NavLink = { label: string; href: string };

// A service as the menus show it: its sprite icon (#i-...) and the one line under its name.
export type ServiceNavLink = NavLink & {
  icon: string;
  line: string;
};

export type ServiceGroup = {
  title: string;
  links: ServiceNavLink[];
};

export const MAIN_NAV: NavLink[] = [
  { label: "Home", href: ROUTES.home },
  { label: "Projects", href: ROUTES.projects },
  { label: "Reviews", href: ROUTES.reviews },
  { label: "About Us", href: ROUTES.about },
  { label: "Contact Us", href: ROUTES.contact },
];

function service(label: string, href: string, icon: string, line: string): ServiceNavLink {
  return { label, href, icon, line };
}

export const SERVICE_NAV: ServiceGroup[] = [
  {
    title: "Design",
    links: [
      service("Brand Identity Design", ROUTES.service.brand, "palette", "Logos and brand systems people remember."),
      service("Website UI/UX Design", ROUTES.service.uiUx, "pen-tool", "Websites people understand at a glance."),
    ],
  },
  {
    title: "Development",
    links: [
      service("Website Development", ROUTES.service.development, "code-xml", "Fast sites your team can edit."),
      service("E-commerce Development", ROUTES.service.ecommerce, "cart", "Online stores built to sell."),
    ],
  },
  {
    title: "Growth & Optimization",
    links: [
      service("SEO & AEO", ROUTES.service.seo, "search", "Found on Google and in AI answers."),
      service("AI Automation", ROUTES.service.automation, "bot", "Every lead answered, day and night."),
    ],
  },
];
