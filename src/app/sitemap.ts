import type { MetadataRoute } from "next";
import { getEnv } from "@/env";

// Only pages that exist go here. Add each page as it ships (see src/lib/routes.ts).
export default function sitemap(): MetadataRoute.Sitemap {
  const origin = getEnv().SITE_URL;
  return [{ url: `${origin}/`, changeFrequency: "monthly", priority: 1 }];
}
