import "server-only";
import { z } from "@/lib/zod";

const schema = z.object({
  // The public origin, used for canonical URLs, the sitemap, Open Graph images and JSON-LD.
  SITE_URL: z.url(),
  NODE_ENV: z.enum(["development", "test", "production"]).default("development"),
  LOG_LEVEL: z.enum(["debug", "info", "warn", "error", "silent"]).optional(),
  // Sanity content. Not secret: the dataset is public and read through the CDN.
  SANITY_PROJECT_ID: z.string().regex(/^[a-z0-9]+$/),
  SANITY_DATASET: z.string().min(1),
  // Shared with the Sanity webhook that tells the site to refresh after a publish. Without it the
  // revalidation route refuses every call and content refreshes on the hourly timer only.
  SANITY_REVALIDATE_SECRET: z.string().min(16).optional(),
  // The contact form's email, sent through Resend. Without the key the form cannot send and offers WhatsApp
  // instead. The sender must be on a domain verified in Resend.
  RESEND_API_KEY: z.string().min(10).optional(),
  CONTACT_TO: z.email(),
  CONTACT_FROM: z.string().min(3),
});

export type Env = z.infer<typeof schema>;

let cached: Env | undefined;

// What the server is given, with the defaults that let a build run without runtime env.
const input = () => ({
  SITE_URL: process.env.SITE_URL ?? (process.env.NODE_ENV === "production" ? "https://naxified.com" : "http://localhost:3000"),
  NODE_ENV: process.env.NODE_ENV,
  LOG_LEVEL: process.env.LOG_LEVEL,
  SANITY_PROJECT_ID: process.env.SANITY_PROJECT_ID ?? "bvprc5dk",
  SANITY_DATASET: process.env.SANITY_DATASET ?? "production",
  SANITY_REVALIDATE_SECRET: process.env.SANITY_REVALIDATE_SECRET || undefined,
  RESEND_API_KEY: process.env.RESEND_API_KEY || undefined,
  CONTACT_TO: process.env.CONTACT_TO || "hello@naxified.com",
  CONTACT_FROM: process.env.CONTACT_FROM || "Naxified Website <website@naxified.com>",
});

// Validated on first use, not at import: `next build` (and the Docker build) runs without
// runtime env, and loading a route module must not crash it. Falls back to the production
// domain, so a build without SITE_URL still points search engines at the real site.
export const getEnv = (): Env => {
  cached ??= schema.parse(input());
  return cached;
};

// The names of the settings that are wrong, never their values; empty when all is well. The health check and the
// start-up log use it, so a bad .env shows up at deploy time instead of as a form that fails for visitors.
export const envProblems = (): string[] => {
  const result = schema.safeParse(input());
  return result.success ? [] : [...new Set(result.error.issues.map((issue) => issue.path.join(".") || "env"))];
};
