import type { MetadataRoute } from "next";
import { getEnv } from "@/env";

export default function robots(): MetadataRoute.Robots {
  const origin = getEnv().SITE_URL;
  return {
    rules: [{ userAgent: "*", allow: "/", disallow: ["/api/"] }],
    sitemap: `${origin}/sitemap.xml`,
    host: origin,
  };
}
