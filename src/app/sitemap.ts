import type { MetadataRoute } from "next";
import { getEnv } from "@/env";
import { ROUTES } from "@/lib/routes";

// Only pages that exist go here. Add each page as it ships (see src/lib/routes.ts).
export default function sitemap(): MetadataRoute.Sitemap {
  const origin = getEnv().SITE_URL;
  return [
    { url: `${origin}/`, changeFrequency: "monthly", priority: 1 },
    { url: `${origin}${ROUTES.services}`, changeFrequency: "monthly", priority: 0.9 },
    { url: `${origin}${ROUTES.projects}`, changeFrequency: "monthly", priority: 0.8 },
  ];
}
