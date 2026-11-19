import type { StaticImageData } from "next/image";
import toolsFigma from "@/assets/tools/figma.svg";
import toolsFramer from "@/assets/tools/framer.svg";
import toolsGohighlevel from "@/assets/tools/gohighlevel.svg";
import toolsHubspot from "@/assets/tools/hubspot.svg";
import toolsMake from "@/assets/tools/make.svg";
import toolsN8n from "@/assets/tools/n8n.svg";
import toolsNextjs from "@/assets/tools/nextjs.svg";
import toolsReact from "@/assets/tools/react.svg";
import toolsSanity from "@/assets/tools/sanity.svg";
import toolsShopify from "@/assets/tools/shopify.svg";
import toolsTailwindcss from "@/assets/tools/tailwindcss.svg";
import toolsTypescript from "@/assets/tools/typescript.svg";
import toolsWebflow from "@/assets/tools/webflow.svg";
import toolsWix from "@/assets/tools/wix.svg";
import toolsWordpress from "@/assets/tools/wordpress.svg";
import toolsZapier from "@/assets/tools/zapier.svg";

// The platforms and tools in the Home "Recent Work" tools row, in marquee order. Each shows its logo.
export type Tool = { name: string; logo: StaticImageData };

export const HOME_TOOLS: Tool[] = [
  { name: "WordPress", logo: toolsWordpress },
  { name: "Webflow", logo: toolsWebflow },
  { name: "Shopify", logo: toolsShopify },
  { name: "Framer", logo: toolsFramer },
  { name: "Wix", logo: toolsWix },
  { name: "Next.js", logo: toolsNextjs },
  { name: "React", logo: toolsReact },
  { name: "TypeScript", logo: toolsTypescript },
  { name: "Tailwind CSS", logo: toolsTailwindcss },
  { name: "Sanity", logo: toolsSanity },
  { name: "Figma", logo: toolsFigma },
  { name: "GoHighLevel", logo: toolsGohighlevel },
  { name: "HubSpot", logo: toolsHubspot },
  { name: "Zapier", logo: toolsZapier },
  { name: "Make", logo: toolsMake },
  { name: "n8n", logo: toolsN8n },
];
