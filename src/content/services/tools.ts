import type { StaticImageData } from "next/image";
import toolsClaude from "@/assets/tools/claude.svg";
import toolsFigma from "@/assets/tools/figma.svg";
import toolsFramer from "@/assets/tools/framer.svg";
import toolsGanalytics from "@/assets/tools/ganalytics.svg";
import toolsGemini from "@/assets/tools/gemini.svg";
import toolsGmaps from "@/assets/tools/gmaps.svg";
import toolsGohighlevel from "@/assets/tools/gohighlevel.svg";
import toolsGooglesearchconsole from "@/assets/tools/googlesearchconsole.svg";
import toolsHubspot from "@/assets/tools/hubspot.svg";
import toolsIllustrator from "@/assets/tools/illustrator.svg";
import toolsMake from "@/assets/tools/make.svg";
import toolsN8n from "@/assets/tools/n8n.svg";
import toolsNextjs from "@/assets/tools/nextjs.svg";
import toolsOpenai from "@/assets/tools/openai.svg";
import toolsPhotoshop from "@/assets/tools/photoshop.svg";
import toolsReact from "@/assets/tools/react.svg";
import toolsSanity from "@/assets/tools/sanity.svg";
import toolsSemrush from "@/assets/tools/semrush.svg";
import toolsShopify from "@/assets/tools/shopify.svg";
import toolsTailwindcss from "@/assets/tools/tailwindcss.svg";
import toolsTypescript from "@/assets/tools/typescript.svg";
import toolsWebflow from "@/assets/tools/webflow.svg";
import toolsWhatsapp from "@/assets/tools/whatsapp.svg";
import toolsWix from "@/assets/tools/wix.svg";
import toolsWordpress from "@/assets/tools/wordpress.svg";
import toolsZapier from "@/assets/tools/zapier.svg";

// The tools on the services overview, by the kind of work they serve (asked by the client: the canvas grid of 11,
// widened to every tool the site names). Each group runs as one column on the tools wall.
export type ServiceTool = { name: string; logo: StaticImageData };
export type ServiceToolGroup = { name: string; tools: ServiceTool[] };

export const SERVICE_TOOL_GROUPS: ServiceToolGroup[] = [
  {
    name: "Design",
    tools: [
      { name: "Figma", logo: toolsFigma },
      { name: "Illustrator", logo: toolsIllustrator },
      { name: "Photoshop", logo: toolsPhotoshop },
      { name: "Framer", logo: toolsFramer },
      { name: "Webflow", logo: toolsWebflow },
    ],
  },
  {
    name: "Build",
    tools: [
      { name: "WordPress", logo: toolsWordpress },
      { name: "Shopify", logo: toolsShopify },
      { name: "Wix", logo: toolsWix },
      { name: "Next.js", logo: toolsNextjs },
      { name: "React", logo: toolsReact },
      { name: "TypeScript", logo: toolsTypescript },
      { name: "Tailwind CSS", logo: toolsTailwindcss },
      { name: "Sanity", logo: toolsSanity },
    ],
  },
  {
    name: "Grow",
    tools: [
      { name: "Semrush", logo: toolsSemrush },
      { name: "Search Console", logo: toolsGooglesearchconsole },
      { name: "Google Analytics", logo: toolsGanalytics },
      { name: "Google Business", logo: toolsGmaps },
      { name: "HubSpot", logo: toolsHubspot },
      { name: "HighLevel", logo: toolsGohighlevel },
    ],
  },
  {
    name: "Automate & AI",
    tools: [
      { name: "n8n", logo: toolsN8n },
      { name: "Make", logo: toolsMake },
      { name: "Zapier", logo: toolsZapier },
      { name: "ChatGPT", logo: toolsOpenai },
      { name: "Claude", logo: toolsClaude },
      { name: "Gemini", logo: toolsGemini },
      { name: "WhatsApp", logo: toolsWhatsapp },
    ],
  },
];

const ALL_TOOLS = SERVICE_TOOL_GROUPS.flatMap((group) => group.tools);

// The tools the services diagram shows, three to a row (asked by the client): a few from each kind of work.
const DIAGRAM_TOOL_NAMES = [
  "Figma",
  "Webflow",
  "WordPress",
  "Shopify",
  "Next.js",
  "React",
  "Framer",
  "Semrush",
  "Search Console",
  "Google Analytics",
  "HighLevel",
  "n8n",
  "Zapier",
  "ChatGPT",
  "Claude",
];

export const SERVICE_DIAGRAM_TOOLS: ServiceTool[] = DIAGRAM_TOOL_NAMES.map((name) => {
  const tool = ALL_TOOLS.find((t) => t.name === name);
  if (!tool) throw new Error(`No logo for the diagram tool "${name}"`);
  return tool;
});
