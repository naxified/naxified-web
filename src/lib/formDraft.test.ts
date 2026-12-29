import { describe, expect, it } from "vitest";
import { hasContent, keptChoice, keptChoices, openingFields } from "./formDraft";

const EMPTY = { name: "", email: "" };

describe("openingFields", () => {
  it("keeps what was typed before the scripts loaded, then the draft", () => {
    expect(openingFields(EMPTY, { name: "Jane", email: "" }, { name: "Old", email: "jane@co.com" })).toEqual({ name: "Jane", email: "jane@co.com" });
  });
  it("ignores a draft that is not text and fields the form does not have", () => {
    expect(openingFields(EMPTY, {}, { name: 4, other: "x" })).toEqual(EMPTY);
  });
});

describe("kept choices", () => {
  it("keeps only what the form still offers", () => {
    expect(keptChoice(["a", "b"], "b")).toBe("b");
    expect(keptChoice(["a", "b"], "c")).toBe("");
    expect(keptChoices(["a", "b"], ["b", "c"])).toEqual(["b"]);
    expect(keptChoices(["a", "b"], "b")).toEqual([]);
  });
});

describe("hasContent", () => {
  it("tells an empty form from one that was started", () => {
    expect(hasContent({ name: " ", picked: [] })).toBe(false);
    expect(hasContent({ name: "", picked: ["a"] })).toBe(true);
  });
});
