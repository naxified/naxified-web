import { describe, expect, it } from "vitest";
import { contactFor, servicesAsked } from "./contactLink";

describe("contactFor", () => {
  it("names the services in the address, and the form reads them back", () => {
    expect(contactFor("seo")).toBe("/contact?service=seo");
    expect(servicesAsked("?service=seo")).toEqual(["SEO & AEO"]);
    expect(servicesAsked(new URL(contactFor("development", "brand"), "https://x.co").search)).toEqual(["Brand Identity Design", "Website Development"]);
  });
  it("ignores what the form does not offer", () => {
    expect(servicesAsked("")).toEqual([]);
    expect(servicesAsked("?service=hacking,toString")).toEqual([]);
  });
});
