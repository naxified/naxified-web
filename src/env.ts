import "server-only";
import { z } from "@/lib/zod";

const schema = z.object({
  // The public origin, used for canonical URLs, the sitemap, Open Graph images and JSON-LD.
  SITE_URL: z.url(),
  NODE_ENV: z.enum(["development", "test", "production"]).default("development"),
  LOG_LEVEL: z.enum(["debug", "info", "warn", "error", "silent"]).optional(),
});

export type Env = z.infer<typeof schema>;

let cached: Env | undefined;

// Validated on first use, not at import: `next build` (and the Docker build) runs without
// runtime env, and loading a route module must not crash it. Falls back to the production
// domain, so a build without SITE_URL still points search engines at the real site.
export const getEnv = (): Env => {
  cached ??= schema.parse({
    SITE_URL: process.env.SITE_URL ?? (process.env.NODE_ENV === "production" ? "https://naxified.com" : "http://localhost:3000"),
    NODE_ENV: process.env.NODE_ENV,
    LOG_LEVEL: process.env.LOG_LEVEL,
  });
  return cached;
};
