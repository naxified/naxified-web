import type { Metadata } from "next";
import { SITE } from "@/content/site";

// The share image every page uses unless it has its own: the file-based app/opengraph-image.jpg (1200 × 630).
// A page that sets its own openGraph replaces the inherited one, image included, so it is named here.
export const SHARE_IMAGE = {
  url: "/opengraph-image.jpg",
  width: 1200,
  height: 630,
  alt: `${SITE.name}: We Design, Develop And Automate Your Growth.`,
} as const;

type PageSeo = {
  // the page's own title; the layout adds " · Naxified"
  title: string;
  description: string;
  // site-relative path, e.g. "/services"
  path: string;
};

// Metadata for an inner page, the same shape on every page (site rule): title, description, canonical URL,
// and Open Graph and Twitter cards that carry the share image. Relative URLs resolve against metadataBase.
export function pageMetadata({ title, description, path }: PageSeo): Metadata {
  const shareTitle = `${SITE.name} · ${title}`;
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: { type: "website", url: path, siteName: SITE.name, title: shareTitle, description, images: [SHARE_IMAGE] },
    twitter: { card: "summary_large_image", title: shareTitle, description, images: [SHARE_IMAGE] },
  };
}
