import { describe, expect, it } from "vitest";
import { mapFaq, mapVideoReview, toImage, type SanityVideoReviewRow } from "./mappers";

const image = (url: string) => ({ asset: { url, metadata: { dimensions: { width: 800, height: 600 }, lqip: "data:image/jpeg;base64,x" } } });

const row: SanityVideoReviewRow = {
  _id: "r1",
  name: "Cindy Placid",
  role: "Rise To Prosperity",
  quote: { before: "He ", highlight: "nailed it", after: "." },
  detail: "Very reliable.",
  videoUrl: "https://vimeo.com/1",
  landscape: null,
  posterZoom: 1.1,
  posterFocusY: "22%",
  avatar: image("https://cdn.sanity.io/a.jpg"),
  poster: image("https://cdn.sanity.io/p.jpg"),
};

describe("toImage", () => {
  it("gives next/image a static-import shaped object", () => {
    expect(toImage(image("https://cdn.sanity.io/a.jpg"))).toEqual({
      src: "https://cdn.sanity.io/a.jpg",
      width: 800,
      height: 600,
      blurDataURL: "data:image/jpeg;base64,x",
    });
  });

  it("returns null for an image without an uploaded asset", () => {
    expect(toImage({ asset: null })).toBeNull();
    expect(toImage(null)).toBeNull();
  });
});

describe("mapFaq", () => {
  it("drops half-written questions and trims the rest", () => {
    expect(mapFaq([{ question: " Q? ", answer: " A. " }, { question: "Only a question", answer: "" }, null])).toEqual([{ question: "Q?", answer: "A." }]);
  });
});

describe("mapVideoReview", () => {
  it("maps a complete review with its poster framing", () => {
    expect(mapVideoReview(row)).toMatchObject({
      name: "Cindy Placid",
      quote: { before: "He ", highlight: "nailed it", after: "." },
      landscape: false,
      framing: { z: "1.1", oy: "22%" },
    });
  });

  it("skips a review the card cannot show", () => {
    expect(mapVideoReview({ ...row, poster: null })).toBeNull();
    expect(mapVideoReview({ ...row, quote: { highlight: "  " } })).toBeNull();
  });

  it("drops a review whose link is not a Vimeo video page", () => {
    expect(mapVideoReview({ ...row, videoUrl: "javascript:alert(1)" })).toBeNull();
    expect(mapVideoReview({ ...row, videoUrl: "https://vimeo.example.com/1" })).toBeNull();
    expect(mapVideoReview({ ...row, videoUrl: "http://vimeo.com/1" })).toBeNull();
    expect(mapVideoReview({ ...row, videoUrl: "https://vimeo.com/1150359567" })).not.toBeNull();
  });

  it("keeps only a sane zoom and a percentage focus", () => {
    expect(mapVideoReview({ ...row, posterZoom: 40, posterFocusY: "22%; color: red" })?.framing).toEqual({ z: "1" });
    expect(mapVideoReview({ ...row, posterZoom: 1.4, posterFocusY: "-5.5%" })?.framing).toEqual({ z: "1.4", oy: "-5.5%" });
  });
});
