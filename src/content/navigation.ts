import { ROUTES } from "@/lib/routes";
import { SERVICE_CLIPS, type ServiceClip } from "./serviceClips";

// Site navigation, shared by the desktop Services menu and the phone and tablet menu. The header follows
// the same order.
export type NavLink = { label: string; href: string };

// A service as the menus show it: its sprite icon (#i-...) and the one line under its name. The desktop menu also
// shows what the service includes (`items`, each opening the part of the service page that covers it) and the glass object
// that stands for it (`clip`).
export type ServiceNavLink = NavLink & {
  icon: string;
  line: string;
  items: NavLink[];
  clip: ServiceClip;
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

// [label, the id of the section or tab on the service page]
type Item = [label: string, section: string];

function service(label: string, href: string, icon: string, line: string, clip: ServiceClip, items: Item[]): ServiceNavLink {
  return { label, href, icon, line, clip, items: items.map(([name, section]) => ({ label: name, href: `${href}#${section}` })) };
}

export const SERVICE_NAV: ServiceGroup[] = [
  {
    title: "Design",
    links: [
      service("Brand Identity Design", ROUTES.service.brand, "palette", "Logos and brand systems people remember.", SERVICE_CLIPS.brand, [
        ["Brand Strategy", "brand-parts"],
        ["Logo Suite", "brand-parts"],
        ["Color System", "brand-parts"],
        ["Typography", "brand-parts"],
        ["Brand Voice", "brand-parts"],
        ["Graphic Elements", "brand-parts"],
        ["Brand Guidelines", "guidelines"],
        ["Launch Files", "launch-files"],
      ]),
      service("Website UI/UX Design", ROUTES.service.uiUx, "pen-tool", "Websites people understand at a glance.", SERVICE_CLIPS.uiUx, [
        ["New Website Design", "project-types"],
        ["Website Redesign", "project-types"],
        ["Sitemap And User Flows", "process"],
        ["Wireframes", "process"],
        ["Page Design In Figma", "figma"],
        ["Reusable Components", "process"],
        ["Clickable Prototype", "process"],
        ["Developer Handoff", "process"],
      ]),
    ],
  },
  {
    title: "Development",
    links: [
      service("Website Development", ROUTES.service.development, "code-xml", "Fast sites your team can edit.", SERVICE_CLIPS.development, [
        ["WordPress", "platform-wordpress"],
        ["Webflow", "platform-webflow"],
        ["Framer", "platform-framer"],
        ["Shopify", "platform-shopify"],
        ["WooCommerce", "platform-woocommerce"],
        ["Next.js", "platform-nextjs"],
        ["Tool Integrations", "integrations"],
        ["Support After Launch", "after-launch"],
      ]),
      service("E-commerce Development", ROUTES.service.ecommerce, "cart", "Online stores built to sell.", SERVICE_CLIPS.ecommerce, [
        ["New Online Store", "project-types"],
        ["Store Redesign", "project-types"],
        ["Store Migration", "project-types"],
        ["Shopify Stores", "platforms"],
        ["WooCommerce Stores", "platforms"],
        ["Custom Stores", "platforms"],
        ["App Connections", "integrations"],
        ["Product Upload", "process"],
      ]),
    ],
  },
  {
    title: "Growth & Optimization",
    links: [
      service("SEO & AEO", ROUTES.service.seo, "search", "Found on Google and in AI answers.", SERVICE_CLIPS.seo, [
        ["Technical Audit", "layer-technical"],
        ["Schema And Entities", "layer-technical"],
        ["Keyword Research", "layer-content"],
        ["On-Page Optimization", "layer-content"],
        ["Answer-Ready Content", "layer-content"],
        ["Local Presence", "layer-authority"],
        ["Consistent Profiles", "layer-authority"],
        ["Trusted Mentions", "layer-authority"],
      ]),
      service("AI Automation", ROUTES.service.automation, "bot", "Every lead answered, day and night.", SERVICE_CLIPS.automation, [
        ["Speed To Lead", "workflows"],
        ["Missed-Call Text Back", "workflows"],
        ["AI Assistant", "assistant"],
        ["Lead Nurture", "workflows"],
        ["Reminders And Rebooking", "workflows"],
        ["Quotes And Invoices", "workflows"],
        ["Review Requests", "workflows"],
        ["Win-Back Campaigns", "workflows"],
      ]),
    ],
  },
];
