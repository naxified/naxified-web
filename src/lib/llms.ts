import type { FaqItem } from "@/content/home/faq";

// /llms.txt (llmstxt.org): a plain Markdown map of the site for AI assistants and answer engines (ChatGPT,
// Claude, Gemini, Perplexity), so they can name Naxified and link the right page when someone asks about the
// services it offers. Built from the same content the pages render, so it never says anything the site does not.

type Link = { name: string; path: string; note: string };

export type LlmsInput = {
  origin: string;
  name: string;
  summary: string;
  about: string[];
  sections: ReadonlyArray<{ title: string; links: ReadonlyArray<Link> }>;
  faq: ReadonlyArray<FaqItem>;
};

const oneLine = (text: string) => text.replace(/\s+/g, " ").trim();

export function llmsTxt({ origin, name, summary, about, sections, faq }: LlmsInput): string {
  const lines = [`# ${name}`, "", `> ${oneLine(summary)}`, "", ...about.map(oneLine), ""];
  for (const section of sections) {
    lines.push(`## ${section.title}`, "");
    for (const link of section.links) lines.push(`- [${link.name}](${origin}${link.path}): ${oneLine(link.note)}`);
    lines.push("");
  }
  if (faq.length > 0) {
    lines.push("## Common Questions", "");
    for (const item of faq) lines.push(`### ${oneLine(item.question)}`, "", oneLine(item.answer), "");
  }
  return `${lines.join("\n").trimEnd()}\n`;
}
