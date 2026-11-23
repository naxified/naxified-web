import type { StaticImageData } from "next/image";
import toolsClaude from "@/assets/tools/claude.svg";
import toolsGanalytics from "@/assets/tools/ganalytics.svg";
import toolsGbp from "@/assets/tools/gbp.svg";
import toolsGmaps from "@/assets/tools/gmaps.svg";
import toolsGoogle from "@/assets/tools/google.svg";
import toolsGooglesearchconsole from "@/assets/tools/googlesearchconsole.svg";
import toolsOpenai from "@/assets/tools/openai.svg";
import toolsSemrush from "@/assets/tools/semrush.svg";
import toolsShopify from "@/assets/tools/shopify.svg";
import toolsWebflow from "@/assets/tools/webflow.svg";
import toolsWordpress from "@/assets/tools/wordpress.svg";

// SEO & AEO page, "Set Up Once, Then Better Every Month": the four steps, in order, as the staircase shows them. The
// first two happen once, at the start; the last two repeat every month. Each names the tools it works with (`with`
// is the label over them) and what the client approves, reviews or receives at that step.
export type SeoTool = { name: string; logo: StaticImageData };
export type SeoStep = {
  title: string;
  text: string;
  with: string;
  tools: SeoTool[];
  you: { verb: string; what: string };
};

const SEARCH_CONSOLE: SeoTool = { name: "Google Search Console", logo: toolsGooglesearchconsole };
const CHATGPT: SeoTool = { name: "ChatGPT", logo: toolsOpenai };
const CLAUDE: SeoTool = { name: "Claude", logo: toolsClaude };

export const SEO_STEPS: SeoStep[] = [
  {
    title: "Audit",
    text: "We review your site, your rankings and what AI tools say about you today, then give you a priority list.",
    with: "Checked With",
    tools: [SEARCH_CONSOLE, { name: "Semrush", logo: toolsSemrush }, CHATGPT, CLAUDE],
    you: { verb: "You Approve", what: "The Priority List" },
  },
  {
    title: "Fix",
    text: "Technical issues and on-page basics are fixed first, most important first.",
    with: "On Your Current Site",
    tools: [
      { name: "WordPress", logo: toolsWordpress },
      { name: "Webflow", logo: toolsWebflow },
      { name: "Shopify", logo: toolsShopify },
    ],
    you: { verb: "You Review", what: "Every Change Made" },
  },
  {
    title: "Build",
    text: "New pages, answers, profiles and trusted mentions, added every month.",
    with: "Published To",
    tools: [
      { name: "Google Search", logo: toolsGoogle },
      { name: "Google Business Profile", logo: toolsGbp },
      { name: "Google Maps", logo: toolsGmaps },
    ],
    you: { verb: "You Approve", what: "Every New Page" },
  },
  {
    title: "Report",
    text: "What moved on Google, what AI tools now say and what comes next, in plain English.",
    with: "Data From",
    tools: [SEARCH_CONSOLE, { name: "Google Analytics", logo: toolsGanalytics }, CHATGPT, CLAUDE],
    you: { verb: "You Receive", what: "A Report Every Month" },
  },
];

// What the Build step adds each month (its own words), shown under its approval, and how many months the Report
// card counts through: a year of reports.
export const SEO_BUILD_ADDS = ["Pages", "Answers", "Profiles", "Mentions"];
export const SEO_REPORT_MONTHS = 12;
