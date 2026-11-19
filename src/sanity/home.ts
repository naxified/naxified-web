import "server-only";
import { HOME_FAQ, type FaqItem } from "@/content/home/faq";
import { HOME_VIDEO_REVIEWS, type VideoReview } from "@/content/home/videoReviews";
import { sanityFetch } from "./client";
import { mapFaq, mapVideoReviews, type SanityFaqRow, type SanityVideoReviewRow } from "./mappers";
import { HOME_FAQ_QUERY, HOME_VIDEO_REVIEWS_QUERY } from "./queries";

// Home content from Sanity. Until the Home Page document lists something (or if Sanity is
// unreachable), the page keeps showing the content that ships with the code in src/content.

export async function getHomeFaq(): Promise<FaqItem[]> {
  const rows = await sanityFetch<SanityFaqRow[] | null>(HOME_FAQ_QUERY);
  const items = mapFaq(rows ?? []);
  return items.length ? items : HOME_FAQ;
}

export async function getHomeVideoReviews(): Promise<VideoReview[]> {
  const rows = await sanityFetch<SanityVideoReviewRow[] | null>(HOME_VIDEO_REVIEWS_QUERY);
  const reviews = mapVideoReviews(rows ?? []);
  return reviews.length ? reviews : HOME_VIDEO_REVIEWS;
}
