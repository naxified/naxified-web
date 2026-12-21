import type { Metadata } from "next";
import { About } from "@/components/modules/Home/About/About";
import { CaseStudies } from "@/components/modules/Home/CaseStudies/CaseStudies";
import { Faq } from "@/components/shared/Faq/Faq";
import { Hero } from "@/components/modules/Home/Hero/Hero";
import { Process } from "@/components/modules/Home/Process/Process";
import { RecentWork } from "@/components/modules/Home/RecentWork/RecentWork";
import { Reviews } from "@/components/modules/Home/Reviews/Reviews";
import { Services } from "@/components/modules/Home/Services/Services";
import { StartProject } from "@/components/modules/Home/StartProject/StartProject";
import { VideoReviews } from "@/components/modules/Home/VideoReviews/VideoReviews";
import { IconSprite } from "@/components/shared/IconSprite/IconSprite";
import { SiteFooter } from "@/components/shared/SiteFooter/SiteFooter";
import { JsonLd } from "@/components/shared/JsonLd/JsonLd";
import { SITE } from "@/content/site";
import { getEnv } from "@/env";
import { faqJsonLd, graph, organizationJsonLd, websiteJsonLd } from "@/lib/jsonLd";
import { getHomeFaq, getHomeVideoReviews } from "@/sanity/home";
import "@/styles/home/index.css";

export const metadata: Metadata = {
  title: { absolute: `${SITE.name} · Websites, Branding, SEO & AI Automation Agency` },
  description: SITE.description,
  alternates: { canonical: "/" },
  // a page's openGraph replaces the layout's, so the type and site name are named again here
  openGraph: {
    type: "website",
    siteName: SITE.name,
    locale: "en_US",
    url: "/",
    title: `${SITE.name} · We Design, Develop And Automate Your Growth`,
    description: SITE.description,
  },
};

// Home, section by section in the order of the "Home" artboard on the design canvas.
export default async function HomePage() {
  const origin = getEnv().SITE_URL;
  // Editable in Sanity (studio-nexified); the FAQ feeds both the accordion and the FAQPage markup.
  const [faq, videoReviews] = await Promise.all([getHomeFaq(), getHomeVideoReviews()]);

  return (
    <div className="hp g hm" id="top">
      <JsonLd data={graph(organizationJsonLd(origin), websiteJsonLd(origin), faqJsonLd(faq))} />
      <a className="skip" href="#main">
        Skip to content
      </a>
      <Hero />
      <main id="main">
        <About />
        <Services />
        <VideoReviews reviews={videoReviews} />
        <RecentWork />
        <Process />
        <Reviews />
        <CaseStudies />
        <Faq items={faq} />
        <StartProject />
      </main>
      <SiteFooter />
      <IconSprite />
    </div>
  );
}
