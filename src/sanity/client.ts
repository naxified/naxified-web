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
    // The API, not the CDN: Next.js caches every read already and only asks Sanity again after a
    // publish (webhook) or the hourly timer. The webhook fires before Sanity's CDN updates, so a
    // CDN read at that moment would cache the old content for another hour. Public dataset: no token.
    useCdn: false,
    perspective: "published",
    // A slow Sanity must not hold a build or a page refresh for the client's default 5 minutes: after 5 seconds the
    // read fails and the page keeps the content that ships with the code.
    timeout: 5000,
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
