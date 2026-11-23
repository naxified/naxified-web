import type { StaticImageData } from "next/image";
import toolsClaude from "@/assets/tools/claude.svg";
import toolsGanalytics from "@/assets/tools/ganalytics.svg";
import toolsGbp from "@/assets/tools/gbp.svg";
import toolsGemini from "@/assets/tools/gemini.svg";
import toolsGmaps from "@/assets/tools/gmaps.svg";
import toolsGoogle from "@/assets/tools/google.svg";
import toolsGooglesearchconsole from "@/assets/tools/googlesearchconsole.svg";
import toolsOpenai from "@/assets/tools/openai.svg";
import toolsPagespeed from "@/assets/tools/pagespeed.svg";
import toolsPerplexity from "@/assets/tools/perplexity.svg";
import toolsSemrush from "@/assets/tools/semrush.svg";

// SEO & AEO page, "Three Layers Of Work, One Base For Google And AI.": the work, as three layers built from the
// bottom up (the technical base first), and the two results they add up to once all three stand.
export type SeoTool = { name: string; logo: StaticImageData };

export type SeoLayer = {
  // "01" to "03", from the base up
  number: string;
  title: string;
  line: string;
  // the layer to start with
  start?: boolean;
  items: { title: string; text: string }[];
  // "What It Changes"
  changes: string;
  // "Checked With"
  tools: SeoTool[];
};

export type SeoOutcome = { label: string; logos: SeoTool[] };

// In build order: the base first, the top last.
export const SEO_LAYERS: SeoLayer[] = [
  {
    number: "01",
    title: "Technical",
    line: "A site that search engines and AI tools can read.",
    start: true,
    items: [
      { title: "Technical Audit", text: "Speed, indexing, structure and errors, fixed in order." },
      { title: "Schema And Entities", text: "Structured data that tells Google and AI tools who you are, what you do and where." },
    ],
    changes: "Google and AI tools can find, read and understand every page.",
    tools: [
      { name: "Search Console", logo: toolsGooglesearchconsole },
      { name: "PageSpeed Insights", logo: toolsPagespeed },
    ],
  },
  {
    number: "02",
    title: "Content",
    line: "Pages built around what your buyers search and ask.",
    items: [
      { title: "Keyword And Question Research", text: "What buyers type into Google and ask AI tools, mapped to your pages." },
      { title: "On-Page Optimization", text: "Titles, headings, copy and internal links." },
      { title: "Answer-Ready Content", text: "Pages and FAQs that answer real questions plainly, easy to rank and to quote." },
    ],
    changes: "You show up for what buyers search, and AI tools can quote your answers.",
    tools: [
      { name: "Semrush", logo: toolsSemrush },
      { name: "Analytics", logo: toolsGanalytics },
    ],
  },
  {
    number: "03",
    title: "Authority And Local",
    line: "Proof that others trust you, nearby and beyond.",
    items: [
      { title: "Local Presence", text: "Google Business Profile and citations, where relevant." },
      { title: "Consistent Profiles", text: "The same facts on your site, profiles and directories." },
      { title: "Trusted Mentions", text: "Links and mentions on sites that Google and AI tools rely on." },
    ],
    changes: "Google and AI tools trust you enough to rank you and name you above competitors.",
    tools: [
      { name: "Business Profile", logo: toolsGbp },
      { name: "Google Maps", logo: toolsGmaps },
    ],
  },
];

// What the three layers hold up, together.
export const SEO_OUTCOMES: SeoOutcome[] = [
  {
    label: "Ranks On Google",
    logos: [
      { name: "Google", logo: toolsGoogle },
      { name: "Google Maps", logo: toolsGmaps },
    ],
  },
  {
    label: "Named In AI Answers",
    logos: [
      { name: "ChatGPT", logo: toolsOpenai },
      { name: "Gemini", logo: toolsGemini },
      { name: "Perplexity", logo: toolsPerplexity },
      { name: "Claude", logo: toolsClaude },
    ],
  },
];
