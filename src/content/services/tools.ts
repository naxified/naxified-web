import type { StaticImageData } from "next/image";
import toolsFigma from "@/assets/tools/figma.svg";
import toolsFramer from "@/assets/tools/framer.svg";
import toolsGohighlevel from "@/assets/tools/gohighlevel.svg";
import toolsGooglesearchconsole from "@/assets/tools/googlesearchconsole.svg";
import toolsN8n from "@/assets/tools/n8n.svg";
import toolsNextjs from "@/assets/tools/nextjs.svg";
import toolsSemrush from "@/assets/tools/semrush.svg";
import toolsShopify from "@/assets/tools/shopify.svg";
import toolsWebflow from "@/assets/tools/webflow.svg";
import toolsWix from "@/assets/tools/wix.svg";
import toolsWordpress from "@/assets/tools/wordpress.svg";

// The tools grid on the services overview, in artboard order.
export type ServiceTool = { name: string; logo: StaticImageData };

export const SERVICE_TOOLS: ServiceTool[] = [
  { name: "Figma", logo: toolsFigma },
  { name: "WordPress", logo: toolsWordpress },
  { name: "Webflow", logo: toolsWebflow },
  { name: "Shopify", logo: toolsShopify },
  { name: "Framer", logo: toolsFramer },
  { name: "Next.js", logo: toolsNextjs },
  { name: "Wix", logo: toolsWix },
  { name: "Semrush", logo: toolsSemrush },
  { name: "Search Console", logo: toolsGooglesearchconsole },
  { name: "n8n", logo: toolsN8n },
  { name: "HighLevel", logo: toolsGohighlevel },
];
