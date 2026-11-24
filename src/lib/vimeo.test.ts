import { describe, expect, it } from "vitest";
import { vimeoPlayerUrl } from "./vimeo";

describe("vimeoPlayerUrl", () => {
  it("turns a video page into its player, playing at once and untracked", () => {
    expect(vimeoPlayerUrl("https://vimeo.com/1150359513")).toBe("https://player.vimeo.com/video/1150359513?autoplay=1&title=0&byline=0&portrait=0&dnt=1");
    expect(vimeoPlayerUrl("https://www.vimeo.com/1150359513/")).toBe("https://player.vimeo.com/video/1150359513?autoplay=1&title=0&byline=0&portrait=0&dnt=1");
  });

  it("keeps a private video's hash", () => {
    expect(vimeoPlayerUrl("https://vimeo.com/1150359513/9a8b7c")).toBe(
      "https://player.vimeo.com/video/1150359513?autoplay=1&title=0&byline=0&portrait=0&dnt=1&h=9a8b7c",
    );
  });

  it("leaves anything that is not a Vimeo video page alone", () => {
    expect(vimeoPlayerUrl("https://vimeo.com/naxified")).toBeNull();
    expect(vimeoPlayerUrl("http://vimeo.com/1150359513")).toBeNull();
    expect(vimeoPlayerUrl("https://evil.example/vimeo.com/1150359513")).toBeNull();
    expect(vimeoPlayerUrl("https://vimeo.com.evil.example/1150359513")).toBeNull();
    expect(vimeoPlayerUrl("/contact")).toBeNull();
    expect(vimeoPlayerUrl("not a url")).toBeNull();
  });
});
