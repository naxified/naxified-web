import { describe, expect, it } from "vitest";
import { HOME_FAQ } from "./faq";
import { HOME_SELECTED_WORK } from "./selectedWork";
import { HOME_SERVICE_TABS } from "./services";
import { HOME_TOOLS } from "./tools";

// The components key their lists by these fields, so duplicates would break React reconciliation.
describe("Home content", () => {
  it("has unique FAQ questions with answers", () => {
    expect(new Set(HOME_FAQ.map((item) => item.question)).size).toBe(HOME_FAQ.length);
    expect(HOME_FAQ.every((item) => item.answer.trim().length > 0)).toBe(true);
  });

  it("has the five services in the order the panels are passed", () => {
    expect(HOME_SERVICE_TABS.map((tab) => tab.name)).toEqual([
      "Website UI/UX Design",
      "Website Development",
      "Brand Identity Design",
      "SEO & AI Search",
      "AI Automation",
    ]);
  });

  it("has five Selected Work projects with unique names and a link each", () => {
    expect(HOME_SELECTED_WORK).toHaveLength(5);
    expect(new Set(HOME_SELECTED_WORK.map((work) => work.name)).size).toBe(HOME_SELECTED_WORK.length);
    expect(HOME_SELECTED_WORK.every((work) => work.href.startsWith("/"))).toBe(true);
  });

  it("has unique tools, TypeScript among them, each with a logo", () => {
    expect(new Set(HOME_TOOLS.map((tool) => tool.name)).size).toBe(HOME_TOOLS.length);
    expect(HOME_TOOLS.map((tool) => tool.name)).toContain("TypeScript");
    expect(HOME_TOOLS.every((tool) => Boolean(tool.logo))).toBe(true);
  });
});
