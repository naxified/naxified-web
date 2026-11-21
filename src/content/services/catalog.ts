import type { StaticImageData } from "next/image";
import servicesAeo from "@/assets/services/aeo.webp";
import servicesAutomation from "@/assets/services/automation.webp";
import servicesBrand from "@/assets/services/brand.webp";
import servicesDevelopment from "@/assets/services/development.webp";
import servicesEcommerce from "@/assets/services/ecommerce.webp";
import servicesSeo from "@/assets/services/seo.webp";
import servicesUx from "@/assets/services/ux.webp";
import { ROUTES } from "@/lib/routes";

// The services overview: seven services in three groups, in the order of the "Services · Overview" artboard.
// Each links to its own page (not built yet; the routes are in ROUTES).
export type Service = {
  code: string;
  name: string;
  line: string;
  chips: string[];
  href: string;
  image: StaticImageData;
};

export type ServiceGroup = {
  number: string;
  name: string;
  // The sprite icon (#i-...) the group's card shows when it collapses into the dock and the diagram.
  icon: string;
  line: string;
  services: Service[];
};

export const SERVICE_GROUPS: ServiceGroup[] = [
  {
    number: "01",
    name: "Design",
    icon: "pen-tool",
    line: "How your business looks and how your website works, planned before a line of code is written.",
    services: [
      {
        code: "01.1",
        name: "Website UI/UX Design",
        line: "Structure, flow and screens designed around what your visitors came to do.",
        chips: ["Figma", "Wireframes", "Prototypes"],
        href: ROUTES.service.uiUx,
        image: servicesUx,
      },
      {
        code: "01.2",
        name: "Brand Identity Design",
        line: "Logos, color, type and voice, built as a system anyone can use.",
        chips: ["Logo", "Guidelines", "Launch Kit"],
        href: ROUTES.service.brand,
        image: servicesBrand,
      },
    ],
  },
  {
    number: "02",
    name: "Development",
    icon: "code-xml",
    line: "Websites and online stores built on the platform that fits how your team works.",
    services: [
      {
        code: "02.1",
        name: "Website Development",
        line: "Fast, accessible websites your team can update without calling a developer.",
        chips: ["WordPress", "Webflow", "Shopify", "Next.js"],
        href: ROUTES.service.development,
        image: servicesDevelopment,
      },
      {
        code: "02.2",
        name: "E-commerce Development",
        line: "Stores that make products easy to find, easy to trust and easy to buy.",
        chips: ["Shopify", "WooCommerce", "Custom"],
        href: ROUTES.service.ecommerce,
        image: servicesEcommerce,
      },
    ],
  },
  {
    number: "03",
    name: "Growth",
    icon: "search",
    line: "Getting found on Google and in AI answers, then answering every lead that comes in.",
    services: [
      {
        code: "03.1",
        name: "Search Engine Optimization",
        line: "Technical fixes, content and authority that move you up on Google.",
        chips: ["Technical", "Content", "Reporting"],
        href: ROUTES.service.seo,
        image: servicesSeo,
      },
      {
        code: "03.2",
        name: "Answer Engine Optimization",
        line: "Be the business that ChatGPT, Gemini and Perplexity recommend.",
        chips: ["ChatGPT", "Gemini", "Perplexity"],
        href: ROUTES.service.aeo,
        image: servicesAeo,
      },
      {
        code: "03.3",
        name: "AI Automation",
        line: "Inquiries answered, leads routed and follow-ups sent without the busywork.",
        chips: ["n8n", "GoHighLevel", "Claude"],
        href: ROUTES.service.automation,
        image: servicesAutomation,
      },
    ],
  },
];
