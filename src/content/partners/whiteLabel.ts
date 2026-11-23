import type { StaticImageData } from "next/image";
import teamHabib from "@/assets/about/team/habib.webp";
import teamSharmin from "@/assets/about/team/sharmin.webp";
import avatarsA3 from "@/assets/home/avatars/a3.webp";

// The white label program on the Partnership artboard: what the partner's client sees, what happens behind the
// scenes, the six promises, and the four steps from brief to launch.

// What Your Client Sees: the partner's brand on everything.
export const CLIENT_SEES: string[] = ["Your logo and colors", "Your email address", "Your staging link", "Your name on reports"];

// Behind The Scenes: the shared Slack channel and the project board. Messages from "You" are the partner's.
export type ChannelMessage = { from: string; time: string; text: string; photo: StaticImageData };

export const PARTNER_CHANNEL: { name: string; messages: ChannelMessage[] } = {
  name: "# partner-youragency",
  messages: [
    { from: "You", time: "10:02 AM", text: "Client approved the homepage. Can we start the inner pages?", photo: avatarsA3 },
    { from: "Habib · Naxified", time: "10:09 AM", text: "Yes. Inner pages start today. Unbranded staging link by Thursday.", photo: teamHabib },
    { from: "Your PM · Naxified", time: "10:11 AM", text: "Timeline updated in your ClickUp board.", photo: teamSharmin },
  ],
};

export type BoardTask = { label: string; state: "done" | "doing" | "next" };

export const PARTNER_BOARD: BoardTask[] = [
  { label: "Discovery and sitemap", state: "done" },
  { label: "Homepage design", state: "done" },
  { label: "Inner pages", state: "doing" },
  { label: "Build and launch", state: "next" },
];

// The six promises beside the switch.
export const WHITE_LABEL_PROMISES: { icon: string; title: string; text: string }[] = [
  { icon: "eye-off", title: "Fully Unbranded", text: "No Naxified logos, credits, links or file data. Staging sites run on neutral or your own domains." },
  { icon: "lock", title: "NDA And Non-Solicitation", text: "Signed before we see a single file. We never contact, pitch or take on your clients." },
  { icon: "tag", title: "Partner Pricing", text: "Rates below our retail prices. You set the final price and keep the margin." },
  { icon: "users", title: "A Dedicated Project Manager", text: "One person who knows your account, in a shared Slack channel or your own tools." },
  { icon: "clock", title: "Replies Within One Business Day", text: "And a fixed partner quote within two business days of your brief." },
  { icon: "file-text", title: "White Label Documents", text: "Proposals, reports and handover guides carry your logo, ready to send." },
];

// From Brief To Launch, Under Your Name: each step's title, what the partner does (you) and what we do (we).
// The small picture above each one is drawn in the section's markup.
export type WhiteLabelStep = { title: string; you: string; we: string };

export const WHITE_LABEL_STEPS: WhiteLabelStep[] = [
  { title: "Intro Call And NDA", you: "Tell us about your agency and the clients you serve.", we: "Sign the NDA and open a private Slack channel for you." },
  { title: "Send A Brief", you: "Share your client's goals, then add your own price on top.", we: "Send a fixed partner quote and a clear timeline." },
  {
    title: "We Build, You Present",
    you: "Present every stage to your client, under your brand.",
    we: "Design and build on unbranded staging, with your logo on every file.",
  },
  { title: "Launch And Support", you: "Launch, invoice your client and keep the margin.", we: "Hand over in your brand and stay on for fixes and growth." },
];
