import { describe, expect, it } from "vitest";
import { llmsTxt } from "./llms";

describe("llmsTxt", () => {
  const text = llmsTxt({
    origin: "https://example.com",
    name: "Studio",
    summary: "We design   websites.",
    about: ["Founded in 2020."],
    sections: [{ title: "Services", links: [{ name: "Web Design", path: "/services/web", note: "Sites\nthat sell." }] }],
    faq: [{ question: "How long?", answer: "A few weeks." }],
  });

  it("opens with the name and a one-line summary, as llmstxt.org asks", () => {
    expect(text.startsWith("# Studio\n\n> We design websites.\n")).toBe(true);
  });

  it("lists each page as an absolute link with its note on one line", () => {
    expect(text).toContain("## Services\n\n- [Web Design](https://example.com/services/web): Sites that sell.\n");
  });

  it("writes the questions word for word and ends with one newline", () => {
    expect(text).toContain("### How long?\n\nA few weeks.");
    expect(text.endsWith("A few weeks.\n")).toBe(true);
  });
});
