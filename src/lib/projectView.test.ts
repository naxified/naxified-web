import { describe, expect, it } from "vitest";
import { FOLDERS_VIEW, readView, sameView, viewHref } from "./projectView";

const FOLDERS = ["all", "pools", "ecommerce"];

describe("readView", () => {
  it("opens the folder and page the address names, in any case", () => {
    expect(readView("?industry=pools&page=2", FOLDERS)).toEqual({ open: "pools", page: 2 });
    expect(readView("?industry=ECOMMERCE", FOLDERS)).toEqual({ open: "ecommerce", page: 1 });
    expect(readView("?industry=all", FOLDERS)).toEqual({ open: "all", page: 1 });
  });
  it("shows the folders for anything else", () => {
    expect(readView("", FOLDERS)).toEqual(FOLDERS_VIEW);
    expect(readView("?industry=nope&page=3", FOLDERS)).toEqual(FOLDERS_VIEW);
    expect(readView("?industry=pools&page=-4", FOLDERS)).toEqual({ open: "pools", page: 1 });
    expect(readView("?industry=pools&page=x", FOLDERS)).toEqual({ open: "pools", page: 1 });
  });
  it("reads back what viewHref writes", () => {
    for (const view of [FOLDERS_VIEW, { open: "pools", page: 1 }, { open: "all", page: 4 }]) {
      expect(sameView(readView(new URL(viewHref(view), "https://x.co").search, FOLDERS), view)).toBe(true);
    }
    expect(viewHref(FOLDERS_VIEW)).toBe("/projects");
  });
});
