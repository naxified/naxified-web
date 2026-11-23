import type { MetadataRoute } from "next";
import { getEnv } from "@/env";
import { PRIVACY_POLICY } from "@/content/legal/privacy";
import { TERMS_OF_USE } from "@/content/legal/terms";
import { CASE_STUDIES } from "@/content/projects/caseStudies";
import { SERVICE_PAGES } from "@/content/services/pages";
import { ROUTES } from "@/lib/routes";

// Only pages that exist go here. Add each page as it ships (see src/lib/routes.ts).
export default function sitemap(): MetadataRoute.Sitemap {
  const origin = getEnv().SITE_URL;
  return [
    { url: `${origin}/`, changeFrequency: "monthly", priority: 1 },
    { url: `${origin}${ROUTES.services}`, changeFrequency: "monthly", priority: 0.9 },
    ...SERVICE_PAGES.map((page) => ({ url: `${origin}${ROUTES.services}/${page.slug}`, changeFrequency: "monthly" as const, priority: 0.9 })),
    { url: `${origin}${ROUTES.projects}`, changeFrequency: "monthly", priority: 0.8 },
    { url: `${origin}${ROUTES.about}`, changeFrequency: "monthly", priority: 0.7 },
    { url: `${origin}${ROUTES.reviews}`, changeFrequency: "monthly", priority: 0.7 },
    { url: `${origin}${ROUTES.contact}`, changeFrequency: "yearly", priority: 0.8 },
    { url: `${origin}${ROUTES.partners}`, changeFrequency: "yearly", priority: 0.6 },
    ...CASE_STUDIES.map((study) => ({ url: `${origin}${ROUTES.projects}/${study.slug}`, changeFrequency: "yearly" as const, priority: 0.7 })),
    { url: `${origin}${ROUTES.privacy}`, lastModified: PRIVACY_POLICY.updated.iso, changeFrequency: "yearly", priority: 0.3 },
    { url: `${origin}${ROUTES.terms}`, lastModified: TERMS_OF_USE.updated.iso, changeFrequency: "yearly", priority: 0.3 },
  ];
}
