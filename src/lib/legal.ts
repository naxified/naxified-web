import type { LegalBlock, LegalDocument, LegalText } from "@/content/legal/types";

// The legal pages' arithmetic, kept free of the DOM so it can be tested: the plain words of a document and how
// long it takes to read.

// Running text as plain words, the links' text included.
export function plainText(text: LegalText): string {
  return typeof text === "string" ? text : text.map((part) => (typeof part === "string" ? part : part.text)).join("");
}

function blockText(block: LegalBlock): string {
  if (block.type === "p") return plainText(block.text);
  if (block.type === "list") return block.items.map(plainText).join(" ");
  return block.items.map((item) => `${item.title} ${plainText(item.text)}`).join(" ");
}

// Every word a reader goes through: the section titles, the plain English summaries and the body.
export function wordCount(doc: LegalDocument): number {
  const text = doc.sections.map((section) => [section.title, section.summary ?? "", ...section.body.map(blockText)].join(" ")).join(" ");
  return text.split(/\s+/).filter(Boolean).length;
}

// Minutes to read at a steady 220 words a minute, never less than one.
export function readingMinutes(doc: LegalDocument, wordsPerMinute = 220): number {
  return Math.max(1, Math.round(wordCount(doc) / wordsPerMinute));
}

// A section's number as the contents and the headings show it: "01", "02" ... "15".
export function sectionNumber(index: number): string {
  return String(index + 1).padStart(2, "0");
}
