import type { Metadata, Viewport } from "next";
import { CursorBubble } from "@/components/shared/CursorBubble/CursorBubble";
import { PageCurtain } from "@/components/shared/PageCurtain/PageCurtain";
import { Preloader } from "@/components/shared/Preloader/Preloader";
import { ScrollMarquee } from "@/components/shared/ScrollMarquee/ScrollMarquee";
import { MediaZoom } from "@/components/shared/MediaZoom/MediaZoom";
import { OffscreenMotion } from "@/components/shared/OffscreenMotion/OffscreenMotion";
import { ScrollTriggerRefresh } from "@/components/shared/ScrollTriggerRefresh/ScrollTriggerRefresh";
import { ScrollReveal } from "@/components/shared/ScrollReveal/ScrollReveal";
import { SmoothScroll } from "@/components/shared/SmoothScroll/SmoothScroll";
import { VideoLightbox } from "@/components/shared/VideoLightbox/VideoLightbox";
import { SITE } from "@/content/site";
import { getEnv } from "@/env";
import { instrumentSans } from "@/lib/fonts";
import { PRELOAD_SCRIPT } from "@/lib/pageReady";
import "./globals.css";

export function generateMetadata(): Metadata {
  return {
    // Relative URLs below (canonical, Open Graph image) resolve against the public origin.
    metadataBase: new URL(getEnv().SITE_URL),
    title: { default: `${SITE.name} · Design, Development & Growth Agency`, template: `%s · ${SITE.name}` },
    description: SITE.description,
    applicationName: SITE.name,
    authors: [{ name: SITE.legalName }],
    formatDetection: { telephone: false, email: false, address: false },
    openGraph: { type: "website", siteName: SITE.name, locale: "en_US" },
    twitter: { card: "summary_large_image" },
    robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 } },
  };
}

export const viewport: Viewport = {
  themeColor: "#0b3d2e",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    // suppressHydrationWarning: the preloader script below marks <html> before React loads (data-pre)
    <html lang="en" className={instrumentSans.variable} data-scroll-behavior="smooth" suppressHydrationWarning>
      <head>
        {/* runs the preloader before the first paint, without waiting for the page's JavaScript (src/lib/pageReady.ts) */}
        <script dangerouslySetInnerHTML={{ __html: PRELOAD_SCRIPT }} />
      </head>
      <body>
        <Preloader />
        {children}
        <SmoothScroll />
        <ScrollReveal />
        <ScrollTriggerRefresh />
        <OffscreenMotion />
        <MediaZoom />
        <CursorBubble />
        <PageCurtain />
        <ScrollMarquee />
        <VideoLightbox />
      </body>
    </html>
  );
}
