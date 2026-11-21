import { describe, expect, it } from "vitest";
import { pageMetadata, SHARE_IMAGE } from "./seo";

describe("pageMetadata", () => {
  const meta = pageMetadata({ title: "Projects", description: "Our work.", path: "/projects" });

  it("sets the canonical URL and the description", () => {
    expect(meta.alternates?.canonical).toBe("/projects");
    expect(meta.description).toBe("Our work.");
  });

  it("gives both share cards the page's title and the share image", () => {
    expect(meta.openGraph).toMatchObject({ url: "/projects", title: "Naxified · Projects", images: [SHARE_IMAGE] });
    expect(meta.twitter).toMatchObject({ card: "summary_large_image", title: "Naxified · Projects", images: [SHARE_IMAGE] });
  });
});
