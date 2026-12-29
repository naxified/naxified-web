import { describe, expect, it } from "vitest";
import { profileLink } from "./profileLink";

describe("profileLink", () => {
  it("opens a profile in its own tab", () => {
    expect(profileLink("https://www.behance.net/x")).toEqual({ href: "https://www.behance.net/x", target: "_blank", rel: "noopener" });
  });
  it("is not a link while the profile has no address", () => {
    expect(profileLink("")).toEqual({ role: "img" });
  });
});
