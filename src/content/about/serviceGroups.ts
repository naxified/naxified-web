import type { StaticImageData } from "next/image";
import servicesBrand from "@/assets/services/brand.webp";
import servicesDevelopment from "@/assets/services/development.webp";
import servicesSeo from "@/assets/services/seo.webp";
import toolsClaude from "@/assets/tools/claude.svg";
import toolsFigma from "@/assets/tools/figma.svg";
import toolsFramer from "@/assets/tools/framer.svg";
import toolsGohighlevel from "@/assets/tools/gohighlevel.svg";
import toolsGoogle from "@/assets/tools/google.svg";
import toolsIllustrator from "@/assets/tools/illustrator.svg";
import toolsN8n from "@/assets/tools/n8n.svg";
import toolsNextjs from "@/assets/tools/nextjs.svg";
import toolsOpenai from "@/assets/tools/openai.svg";
import toolsPhotoshop from "@/assets/tools/photoshop.svg";
import toolsShopify from "@/assets/tools/shopify.svg";
import toolsWebflow from "@/assets/tools/webflow.svg";
import toolsWordpress from "@/assets/tools/wordpress.svg";
import { ROUTES } from "@/lib/routes";

// The About page's seven services in their three groups: each group's promise, a picture of the work, its
// services (with the short name some carry) and the tools behind it.
export type ServiceGroup = {
  name: string;
  text: string;
  image: StaticImageData;
  imageAlt: string;
  services: { name: string; short?: string; text: string; href: string }[];
  tools: { name: string; logo: StaticImageData }[];
};

export const SERVICE_GROUPS: ServiceGroup[] = [
  {
    name: "Design",
    text: "How your business looks and how your website works, planned before a line of code is written.",
    image: servicesBrand,
    imageAlt: "Business cards from a brand identity by Naxified for Kordal Coffee Roasters",
    services: [
      { name: "Brand Identity Design", text: "Logos and brand systems people remember.", href: ROUTES.service.brand },
      { name: "Website Design", text: "Strategic website design & UI/UX.", href: ROUTES.service.uiUx },
    ],
    tools: [
      { name: "Figma", logo: toolsFigma },
      { name: "Illustrator", logo: toolsIllustrator },
      { name: "Photoshop", logo: toolsPhotoshop },
      { name: "Claude", logo: toolsClaude },
    ],
  },
  {
    name: "Development",
    text: "Websites and online stores built on the platform that suits your team, from WordPress to custom Next.js.",
    image: servicesDevelopment,
    imageAlt: "A staffing website built by Naxified, open in a browser",
    services: [
      { name: "Website Development", text: "Fast sites your team can edit.", href: ROUTES.service.development },
      { name: "E-commerce Development", text: "Online stores built to sell.", href: ROUTES.service.ecommerce },
    ],
    tools: [
      { name: "WordPress", logo: toolsWordpress },
      { name: "Webflow", logo: toolsWebflow },
      { name: "Shopify", logo: toolsShopify },
      { name: "Framer", logo: toolsFramer },
      { name: "Next.js", logo: toolsNextjs },
    ],
  },
  {
    name: "Growth & Optimization",
    text: "Getting found on Google and in AI answers, then replying to every lead automatically.",
    image: servicesSeo,
    imageAlt: "A business ranking first on Google search and Google Maps",
    services: [
      { name: "Search Engine Optimization", short: "SEO", text: "Found on Google by the right customers.", href: ROUTES.service.seo },
      { name: "Answer Engine Optimization", short: "AEO", text: "Show up when people ask ChatGPT or Google AI.", href: ROUTES.service.aeo },
      { name: "AI Automation", text: "Every lead answered, day and night.", href: ROUTES.service.automation },
    ],
    tools: [
      { name: "Google", logo: toolsGoogle },
      { name: "ChatGPT", logo: toolsOpenai },
      { name: "Claude", logo: toolsClaude },
      { name: "n8n", logo: toolsN8n },
      { name: "GoHighLevel", logo: toolsGohighlevel },
    ],
  },
];
