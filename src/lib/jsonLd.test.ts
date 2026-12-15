import { describe, expect, it } from "vitest";
import { HOME_FAQ } from "@/content/home/faq";
import {
  breadcrumbJsonLd,
  contactPageJsonLd,
  faqJsonLd,
  serviceJsonLd,
  graph,
  organizationJsonLd,
  serializeJsonLd,
  webPageJsonLd,
  websiteJsonLd,
} from "./jsonLd";

const origin = "https://naxified.com";

describe("serializeJsonLd", () => {
  it("cannot close the surrounding script tag", () => {
    const out = serializeJsonLd({ text: "</script><script>alert(1)</script>" });
    expect(out).not.toContain("</script>");
    expect(JSON.parse(out)).toEqual({ text: "</script><script>alert(1)</script>" });
  });
});

describe("faqJsonLd", () => {
  it("has one Question per FAQ item, word for word", () => {
    const data = faqJsonLd(HOME_FAQ) as { mainEntity: { name: string; acceptedAnswer: { text: string } }[] };
    expect(data.mainEntity).toHaveLength(HOME_FAQ.length);
    expect(data.mainEntity[0]?.name).toBe(HOME_FAQ[0]?.question);
    expect(data.mainEntity[0]?.acceptedAnswer.text).toBe(HOME_FAQ[0]?.answer);
  });
});

describe("organizationJsonLd", () => {
  it("lists only real profile links", () => {
    const data = organizationJsonLd(origin) as { sameAs: string[] };
    expect(data.sameAs.length).toBeGreaterThan(0);
    expect(data.sameAs.every((url) => url.startsWith("https://"))).toBe(true);
  });

  it("links the website to the organisation by @id", () => {
    const site = websiteJsonLd(origin) as { publisher: { "@id": string } };
    expect(site.publisher["@id"]).toBe((organizationJsonLd(origin) as { "@id": string })["@id"]);
  });
});

describe("breadcrumbJsonLd", () => {
  it("numbers the steps from one and makes their URLs absolute", () => {
    const crumbs = breadcrumbJsonLd("https://naxified.com", [
      { name: "Home", path: "/" },
      { name: "Services", path: "/services" },
    ]);
    expect(crumbs["itemListElement"]).toEqual([
      { "@type": "ListItem", position: 1, name: "Home", item: "https://naxified.com/" },
      { "@type": "ListItem", position: 2, name: "Services", item: "https://naxified.com/services" },
    ]);
  });
});

describe("graph", () => {
  it("wraps things in one schema.org @graph", () => {
    expect(graph(websiteJsonLd(origin))).toMatchObject({ "@context": "https://schema.org", "@graph": [{ "@type": "WebSite" }] });
  });
});

describe("contactPageJsonLd", () => {
  it("marks up the contact page with the studio's email, phone and offices", () => {
    const page = contactPageJsonLd(origin, "/contact", [
      { city: "Decatur", postal: { street: "3136 Pheasant Dr.", locality: "Decatur", region: "GA", country: "US" } },
      { city: "Sonaimuri", postal: { locality: "Sonaimuri", region: "Noakhali", country: "BD" } },
    ]) as Record<string, unknown>;
    expect(page["@type"]).toBe("ContactPage");
    expect(page.url).toBe("https://naxified.com/contact");
    const org = page.mainEntity as Record<string, unknown>;
    expect(org.email).toBe("hello@naxified.com");
    const decatur = { "@type": "PostalAddress", streetAddress: "3136 Pheasant Dr.", addressLocality: "Decatur", addressRegion: "GA", addressCountry: "US" };
    expect(org.address).toEqual(decatur);
    expect(org.location).toEqual([
      { "@type": "Place", name: "Decatur", address: decatur },
      {
        "@type": "Place",
        name: "Sonaimuri",
        address: { "@type": "PostalAddress", addressLocality: "Sonaimuri", addressRegion: "Noakhali", addressCountry: "BD" },
      },
    ]);
  });
});

describe("serviceJsonLd", () => {
  it("marks up the service with its page and the studio as provider", () => {
    const service = serviceJsonLd(origin, { name: "Website Development", description: "Sites.", path: "/services/website-development" }) as Record<
      string,
      unknown
    >;
    expect(service["@type"]).toBe("Service");
    expect(service.url).toBe("https://naxified.com/services/website-development");
    expect(service.provider).toEqual({ "@id": "https://naxified.com/#organization" });
  });
});

describe("webPageJsonLd", () => {
  it("marks up a plain page with the date it last changed, on Naxified's website", () => {
    const page = webPageJsonLd(origin, { path: "/privacy-policy", name: "Privacy Policy", description: "How we handle it.", dateModified: "2026-11-23" });
    expect(page["@type"]).toBe("WebPage");
    expect(page.url).toBe("https://naxified.com/privacy-policy");
    expect(page.dateModified).toBe("2026-11-23");
    expect(page.isPartOf).toEqual({ "@id": "https://naxified.com/#website" });
    expect(page.publisher).toEqual({ "@id": "https://naxified.com/#organization" });
  });
});
