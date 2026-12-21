import type { Metadata } from "next";
import { Combinations } from "@/components/modules/Services/Combinations/Combinations";
import { ServiceCatalog } from "@/components/modules/Services/Catalog/ServiceCatalog";
import { ServicesHero } from "@/components/modules/Services/Hero/ServicesHero";
import { ToolsGrid } from "@/components/modules/Services/Tools/ToolsGrid";
import { Faq } from "@/components/shared/Faq/Faq";
import { IconSprite } from "@/components/shared/IconSprite/IconSprite";
import { JsonLd } from "@/components/shared/JsonLd/JsonLd";
import { SiteFooter } from "@/components/shared/SiteFooter/SiteFooter";
import { SiteHeader } from "@/components/shared/SiteHeader/SiteHeader";
import { getEnv } from "@/env";
import { SERVICE_GROUPS } from "@/content/services/catalog";
import { breadcrumbJsonLd, faqJsonLd, graph, itemListJsonLd } from "@/lib/jsonLd";
import { ROUTES } from "@/lib/routes";
import { pageMetadata } from "@/lib/seo";
import { getHomeFaq } from "@/sanity/home";
import "@/styles/home/index.css";
import "@/styles/services/index.css";

const description =
  "Six services across design, development and growth: UI/UX design, brand identity, website and e-commerce development, SEO and AEO, and AI automation.";

export const metadata: Metadata = pageMetadata({ title: "Web Design, Development, SEO & AI Services", description, path: ROUTES.services });

// Services overview, section by section in the order of the "Services · Overview" artboard on the design canvas.
export default async function ServicesPage() {
  const origin = getEnv().SITE_URL;
  // The same questions as Home (edited once, in Sanity).
  const faq = await getHomeFaq();

  return (
    <div className="hp g site svo" id="top">
      <JsonLd
        data={graph(
          breadcrumbJsonLd(origin, [
            { name: "Home", path: ROUTES.home },
            { name: "Services", path: ROUTES.services },
          ]),
          itemListJsonLd(
            "Naxified Services",
            SERVICE_GROUPS.flatMap((group) =>
              group.services.map((service) => ({ type: "Service", name: service.name, description: service.line, url: `${origin}${service.href}` })),
            ),
          ),
          faqJsonLd(faq),
        )}
      />
      <a className="skip" href="#main">
        Skip to content
      </a>
      <SiteHeader />
      <main id="main">
        <ServicesHero />
        <ServiceCatalog />
        <Combinations />
        <ToolsGrid />
        <Faq items={faq} />
      </main>
      <SiteFooter />
      <IconSprite />
    </div>
  );
}
