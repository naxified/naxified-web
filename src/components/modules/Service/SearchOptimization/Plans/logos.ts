import type { StaticImageData } from "next/image";
import toolsClaude from "@/assets/tools/claude.svg";
import toolsGemini from "@/assets/tools/gemini.svg";
import toolsGmaps from "@/assets/tools/gmaps.svg";
import toolsGoogle from "@/assets/tools/google.svg";
import toolsOpenai from "@/assets/tools/openai.svg";
import toolsPerplexity from "@/assets/tools/perplexity.svg";
import type { SeoPlanLogo } from "@/content/services/seoPlans";

// The plan picker's logos, by the names the content uses, and what each one is.
export const PLAN_LOGOS: Record<SeoPlanLogo, { src: StaticImageData; name: string }> = {
  google: { src: toolsGoogle, name: "Google" },
  gmaps: { src: toolsGmaps, name: "Google Maps" },
  openai: { src: toolsOpenai, name: "ChatGPT" },
  claude: { src: toolsClaude, name: "Claude" },
  gemini: { src: toolsGemini, name: "Gemini" },
  perplexity: { src: toolsPerplexity, name: "Perplexity" },
};

// The four AI tools the answer is checked in.
export const AI_TOOLS: SeoPlanLogo[] = ["openai", "claude", "gemini", "perplexity"];
