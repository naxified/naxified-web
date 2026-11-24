import type { StaticImageData } from "next/image";
import toolsClaude from "@/assets/tools/claude.svg";
import toolsFacebook from "@/assets/tools/facebook.svg";
import toolsGemini from "@/assets/tools/gemini.svg";
import toolsGoogle from "@/assets/tools/google.svg";
import toolsHubspot from "@/assets/tools/hubspot.svg";
import toolsMake from "@/assets/tools/make.svg";
import toolsN8n from "@/assets/tools/n8n.svg";
import toolsOpenai from "@/assets/tools/openai.svg";
import toolsWhatsapp from "@/assets/tools/whatsapp.svg";
import toolsZapier from "@/assets/tools/zapier.svg";

// AI Automation page, "Built On Tools You Trust, Connected To The Ones You Use.": the tools, in the artboard's four
// groups, each with its note. A tool has a logo from src/assets/tools, or one of the site's icons when it is not one
// product (text messages, email, the client's own CRM). The automation platforms run the workflows, so they circle
// the hub; the rest sit on the outer orbit. AUTO_TOOL_FLOWS are example connections the constellation plays.
export type AutoToolGroupId = "platforms" | "crm" | "messages" | "ai";
export type AutoToolId =
  | "n8n"
  | "make"
  | "zapier"
  | "hubspot"
  | "google"
  | "crm"
  | "text"
  | "email"
  | "whatsapp"
  | "facebook"
  | "claude"
  | "chatgpt"
  | "gemini";

export type AutoTool = { id: AutoToolId; name: string; logo?: StaticImageData; icon?: string };
export type AutoToolGroup = { id: AutoToolGroupId; label: string; note: string; tools: AutoTool[] };

export const AUTO_TOOL_GROUPS: AutoToolGroup[] = [
  {
    id: "platforms",
    label: "Automation Platforms",
    note: "We pick one based on your tools and who will run it.",
    tools: [
      { id: "n8n", name: "n8n", logo: toolsN8n },
      { id: "make", name: "Make", logo: toolsMake },
      { id: "zapier", name: "Zapier", logo: toolsZapier },
    ],
  },
  {
    id: "crm",
    label: "CRM And Calendars",
    note: "We start with the CRM you have, and suggest a change only when it helps.",
    tools: [
      { id: "hubspot", name: "HubSpot", logo: toolsHubspot },
      { id: "google", name: "Google Workspace", logo: toolsGoogle },
      { id: "crm", name: "Your Current CRM", icon: "database" },
    ],
  },
  {
    id: "messages",
    label: "Messages",
    note: "Your assistant and your team answer on the same channels.",
    tools: [
      { id: "text", name: "Text Messages", icon: "message-circle" },
      { id: "email", name: "Email", icon: "mail" },
      { id: "whatsapp", name: "WhatsApp", logo: toolsWhatsapp },
      { id: "facebook", name: "Facebook And Instagram", logo: toolsFacebook },
    ],
  },
  {
    id: "ai",
    label: "AI Models",
    note: "The engine behind your assistant, working from your business brain.",
    tools: [
      { id: "claude", name: "Claude", logo: toolsClaude },
      { id: "chatgpt", name: "ChatGPT", logo: toolsOpenai },
      { id: "gemini", name: "Gemini", logo: toolsGemini },
    ],
  },
];

// The outer orbit, clockwise from the top: the groups interleaved, so each filter lights tools all round it.
export const AUTO_TOOL_ORBIT: AutoToolId[] = ["whatsapp", "hubspot", "claude", "email", "google", "chatgpt", "text", "crm", "gemini", "facebook"];

// What the constellation plays, one connection at a time: something arrives from one tool, runs through the
// workflow in the hub and goes out to another. Examples, not a list of every connection.
export type AutoToolFlow = { from: AutoToolId; to: AutoToolId; text: string };

export const AUTO_TOOL_FLOWS: AutoToolFlow[] = [
  { from: "whatsapp", to: "hubspot", text: "A WhatsApp enquiry is saved as a lead in HubSpot." },
  { from: "facebook", to: "claude", text: "A Facebook message is answered by your assistant, on Claude." },
  { from: "claude", to: "google", text: "Your assistant books the visit in Google Calendar." },
  { from: "google", to: "text", text: "A reminder text goes out the day before the visit." },
  { from: "hubspot", to: "email", text: "A lead who has not booked gets a follow-up email." },
  { from: "email", to: "crm", text: "A reply by email stops the follow-ups in your CRM." },
];
