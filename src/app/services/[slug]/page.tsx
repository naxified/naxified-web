import type { ComponentType } from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { BrandIdentitySections } from "@/components/modules/Service/BrandIdentity/BrandIdentitySections";
import { EcommerceSections } from "@/components/modules/Service/Ecommerce/EcommerceSections";
import { SearchOptimizationSections } from "@/components/modules/Service/SearchOptimization/SearchOptimizationSections";
import { ServiceToggles } from "@/components/modules/Service/ServiceToggles";
import { WebsiteDesignSections } from "@/components/modules/Service/WebsiteDesign/WebsiteDesignSections";
import { WebsiteDevelopmentSections } from "@/components/modules/Service/WebsiteDevelopment/WebsiteDevelopmentSections";
import { PageHero } from "@/components/shared/PageHero/PageHero";
import { IconSprite } from "@/components/shared/IconSprite/IconSprite";
import { JsonLd } from "@/components/shared/JsonLd/JsonLd";
import { SiteFooter } from "@/components/shared/SiteFooter/SiteFooter";
import { SiteHeader } from "@/components/shared/SiteHeader/SiteHeader";
import { getServicePage, SERVICE_PAGES, type ServicePage } from "@/content/services/pages";
import { getEnv } from "@/env";
import { breadcrumbJsonLd, graph, serviceJsonLd } from "@/lib/jsonLd";
import { ROUTES } from "@/lib/routes";
import { pageMetadata } from "@/lib/seo";
import "@/styles/home/index.css";
import "@/styles/service/index.css";

const SECTIONS: Record<ServicePage["key"], ComponentType> = {
  uiUx: WebsiteDesignSections,
  brand: BrandIdentitySections,
  development: WebsiteDevelopmentSections,
  seo: SearchOptimizationSections,
  ecommerce: EcommerceSections,
};

// Only the service pages that exist; any other /services/<slug> is a 404.
export const dynamicParams = false;

export function generateStaticParams() {
  return SERVICE_PAGES.map((page) => ({ slug: page.slug }));
}

export async function generateMetadata(props: PageProps<"/services/[slug]">): Promise<Metadata> {
  const { slug } = await props.params;
  const page = getServicePage(slug);
  if (!page) return {};
  return pageMetadata({ title: page.title, description: page.description, path: `${ROUTES.services}/${page.slug}` });
}

// A service page, section by section in the order of its artboard on the design canvas.
export default async function ServicePageRoute(props: PageProps<"/services/[slug]">) {
  const { slug } = await props.params;
  const page = getServicePage(slug);
  if (!page) notFound();
  const Sections = SECTIONS[page.key];
  const origin = getEnv().SITE_URL;
  const path = `${ROUTES.services}/${page.slug}`;

  return (
    <div className="hp g site svp" id="top">
      <JsonLd
        data={graph(
          breadcrumbJsonLd(origin, [
            { name: "Home", path: ROUTES.home },
            { name: "Services", path: ROUTES.services },
            { name: page.name, path },
          ]),
          serviceJsonLd(origin, { name: page.name, description: page.description, path }),
        )}
      />
      <a className="skip" href="#main">
        Skip to content
      </a>
      <SiteHeader />
      <main id="main">
        {/* the inner pages' banner, as on the services overview (asked by the client), with the artboard's copy */}
        <PageHero
          crumb={page.name}
          trail={[{ name: "Services", href: ROUTES.services }]}
          title={page.hero.title}
          accent={page.hero.accent}
          lead={page.hero.lead}
        />
        <ServiceToggles>
          <Sections />
        </ServiceToggles>
      </main>
      <SiteFooter />
      <IconSprite />
    </div>
  );
}
