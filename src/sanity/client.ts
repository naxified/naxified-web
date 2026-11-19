import "server-only";
import { createClient, type QueryParams } from "@sanity/client";
import { getEnv } from "@/env";
import { logger } from "@/lib/logger";

// Every Sanity read carries this tag; the revalidation webhook expires it after a publish.
export const SANITY_TAG = "sanity";
// Without the webhook, content still refreshes at least this often (seconds).
const FALLBACK_REVALIDATE = 3600;

let client: ReturnType<typeof createClient> | undefined;

const getClient = () => {
  const { SANITY_PROJECT_ID, SANITY_DATASET } = getEnv();
  client ??= createClient({
    projectId: SANITY_PROJECT_ID,
    dataset: SANITY_DATASET,
    apiVersion: "2026-02-01",
    // Published content from the CDN: the dataset is public, so no token on the server or in the browser.
    useCdn: true,
    perspective: "published",
  });
  return client;
};

// Reads published content, cached by Next.js until the webhook or the hourly timer refreshes it.
// Returns null when Sanity cannot be reached, so a page can fall back to its built-in content
// instead of failing to render.
export async function sanityFetch<T>(query: string, params: QueryParams = {}): Promise<T | null> {
  try {
    return await getClient().fetch<T>(query, params, { next: { revalidate: FALLBACK_REVALIDATE, tags: [SANITY_TAG] } });
  } catch (error) {
    logger.warn("sanity fetch failed", { query: query.slice(0, 80), reason: error instanceof Error ? error.message : "unknown" });
    return null;
  }
}
