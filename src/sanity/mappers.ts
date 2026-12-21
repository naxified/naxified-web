import type { StaticImageData } from "next/image";
import type { FaqItem } from "@/content/home/faq";
import type { VideoReview } from "@/content/home/videoReviews";
import { vimeoPlayerUrl } from "@/lib/vimeo";

// Raw shapes returned by the queries in ./queries. Editors can leave fields empty, so every
// field is optional here and the mappers drop anything the page cannot render.

export type SanityImage = {
  asset?: { url?: string; metadata?: { dimensions?: { width?: number; height?: number }; lqip?: string } } | null;
} | null;

export type SanityFaqRow = { question?: string | null; answer?: string | null } | null;

export type SanityVideoReviewRow = {
  _id: string;
  name?: string | null;
  role?: string | null;
  spokenName?: string | null;
  quote?: { before?: string | null; highlight?: string | null; after?: string | null } | null;
  detail?: string | null;
  videoUrl?: string | null;
  landscape?: boolean | null;
  posterZoom?: number | null;
  posterFocusY?: string | null;
  avatar?: SanityImage;
  poster?: SanityImage;
} | null;

// A Sanity image in the shape next/image takes for a static import, so components treat
// CMS images and bundled images the same way.
export function toImage(image: SanityImage | undefined): StaticImageData | null {
  const asset = image?.asset;
  const width = asset?.metadata?.dimensions?.width;
  const height = asset?.metadata?.dimensions?.height;
  if (!asset?.url || !width || !height) return null;
  return { src: asset.url, width, height, blurDataURL: asset.metadata?.lqip };
}

export function mapFaq(rows: SanityFaqRow[]): FaqItem[] {
  return rows.flatMap((row) => {
    const question = row?.question?.trim();
    const answer = row?.answer?.trim();
    return question && answer ? [{ question, answer }] : [];
  });
}

// The poster's zoom, between 1x and 3x (anything else is a typo: the plain 1x), and its vertical focus, a percentage
// such as "22%" (anything else is left out). Both end up in CSS variables, so only these shapes get through.
const zoom = (value: number | null | undefined) => (typeof value === "number" && Number.isFinite(value) && value >= 1 && value <= 3 ? value : 1);
const PERCENT = /^-?\d{1,3}(\.\d+)?%$/;

// A video review whose link is not a Vimeo video page (https://vimeo.com/<id>) is dropped: the site links to it and
// plays it in its Vimeo player, so any other address, a typo included, would be a broken or foreign link.
export function mapVideoReview(row: SanityVideoReviewRow): VideoReview | null {
  if (!row) return null;
  if (!row.videoUrl || !vimeoPlayerUrl(row.videoUrl)) return null;
  const avatar = toImage(row.avatar);
  const poster = toImage(row.poster);
  const highlight = row.quote?.highlight?.trim();
  if (!row.name || !row.role || !row.detail || !row.videoUrl || !highlight || !avatar || !poster) return null;
  return {
    name: row.name,
    role: row.role,
    ...(row.spokenName ? { spokenName: row.spokenName } : {}),
    quote: { before: row.quote?.before ?? "", highlight, after: row.quote?.after ?? "" },
    detail: row.detail,
    avatar,
    poster,
    videoUrl: row.videoUrl,
    landscape: row.landscape ?? false,
    framing: { z: String(zoom(row.posterZoom)), ...(row.posterFocusY && PERCENT.test(row.posterFocusY) ? { oy: row.posterFocusY } : {}) },
  };
}

export function mapVideoReviews(rows: SanityVideoReviewRow[]): VideoReview[] {
  return rows.flatMap((row) => {
    const review = mapVideoReview(row);
    return review ? [review] : [];
  });
}
