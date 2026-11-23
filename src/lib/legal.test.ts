import { describe, expect, it } from "vitest";
import { PRIVACY_POLICY } from "@/content/legal/privacy";
import { TERMS_OF_USE } from "@/content/legal/terms";
import type { LegalDocument } from "@/content/legal/types";
import { plainText, readingMinutes, sectionNumber, wordCount } from "./legal";

const doc = (words: number): LegalDocument => ({
  name: "Test",
  title: "A",
  accent: "B",
  lead: "C",
  updated: { iso: "2026-11-23", label: "23 November 2026" },
  sections: [{ id: "one", title: "One", body: [{ type: "p", text: Array.from({ length: words - 1 }, () => "word").join(" ") }] }],
  contact: { title: "Q", accent: "A", text: "T" },
  related: { name: "R", href: "/", text: "T" },
});

describe("plainText", () => {
  it("keeps the words of the links", () => {
    expect(plainText(["Email ", { text: "hello@naxified.com", href: "mailto:hello@naxified.com" }, " today."])).toBe("Email hello@naxified.com today.");
  });
});

describe("wordCount", () => {
  it("counts titles, summaries, paragraphs, lists and cards", () => {
    const counted = wordCount({
      ...doc(1),
      sections: [
        {
          id: "a",
          title: "Two Words",
          summary: "three more words",
          body: [
            { type: "p", text: "four" },
            { type: "list", items: ["five", ["six ", { text: "seven", href: "/" }]] },
            { type: "cards", items: [{ title: "Eight", text: "nine ten" }] },
          ],
        },
      ],
    });
    expect(counted).toBe(12);
  });
});

describe("readingMinutes", () => {
  it("reads 220 words a minute, never less than one", () => {
    expect(readingMinutes(doc(10))).toBe(1);
    expect(readingMinutes(doc(660))).toBe(3);
  });

  it("gives both legal pages a sensible reading time", () => {
    for (const legal of [PRIVACY_POLICY, TERMS_OF_USE]) {
      expect(readingMinutes(legal)).toBeGreaterThanOrEqual(5);
      expect(readingMinutes(legal)).toBeLessThanOrEqual(15);
    }
  });
});

describe("sectionNumber", () => {
  it("pads to two digits", () => {
    expect(sectionNumber(0)).toBe("01");
    expect(sectionNumber(14)).toBe("15");
  });
});

describe("the legal documents", () => {
  it("give every section a unique anchor", () => {
    for (const legal of [PRIVACY_POLICY, TERMS_OF_USE]) {
      const ids = legal.sections.map((section) => section.id);
      expect(new Set(ids).size).toBe(ids.length);
      for (const id of ids) expect(id).toMatch(/^[a-z][a-z0-9-]*$/);
    }
  });

  it("link each other", () => {
    expect(PRIVACY_POLICY.related.href).toBe("/terms-of-use");
    expect(TERMS_OF_USE.related.href).toBe("/privacy-policy");
  });
});
