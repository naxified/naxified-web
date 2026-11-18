import { ROUTES } from "@/lib/routes";

// Site navigation, shared by the phone and tablet menu. The desktop header and mega menu
// follow the same order.
export type NavLink = { label: string; href: string };
export type ServiceGroup = { title: string; links: NavLink[] };

export const MAIN_NAV: NavLink[] = [
  { label: "Home", href: ROUTES.home },
  { label: "Projects", href: ROUTES.projects },
  { label: "Reviews", href: ROUTES.reviews },
  { label: "About Us", href: ROUTES.about },
  { label: "Contact Us", href: ROUTES.contact },
];

export const SERVICE_NAV: ServiceGroup[] = [
  {
    title: "Design",
    links: [
      { label: "Brand Identity Design", href: ROUTES.service.brand },
      { label: "Website UI/UX Design", href: ROUTES.service.uiUx },
    ],
  },
  {
    title: "Development",
    links: [
      { label: "Website Development", href: ROUTES.service.development },
      { label: "E-commerce Development", href: ROUTES.service.ecommerce },
    ],
  },
  {
    title: "Growth & Optimization",
    links: [
      { label: "Search Engine Optimization", href: ROUTES.service.seo },
      { label: "Answer Engine Optimization", href: ROUTES.service.aeo },
      { label: "AI Automation", href: ROUTES.service.automation },
    ],
  },
];
