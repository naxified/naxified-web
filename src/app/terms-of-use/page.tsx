import type { Metadata } from "next";
import { LegalPage } from "@/components/modules/Legal/LegalPage";
import { IconSprite } from "@/components/shared/IconSprite/IconSprite";
import { JsonLd } from "@/components/shared/JsonLd/JsonLd";
import { SiteFooter } from "@/components/shared/SiteFooter/SiteFooter";
import { SiteHeader } from "@/components/shared/SiteHeader/SiteHeader";
import { TERMS_OF_USE } from "@/content/legal/terms";
import { getEnv } from "@/env";
import { breadcrumbJsonLd, graph, webPageJsonLd } from "@/lib/jsonLd";
import { ROUTES } from "@/lib/routes";
import { pageMetadata } from "@/lib/seo";
import "@/styles/home/index.css";
import "@/styles/legal/index.css";

const description =
  "The rules for using the Naxified website: acceptable use, our content and portfolio, enquiries that commit nobody, partner programs, liability and the law.";

export const metadata: Metadata = pageMetadata({ title: TERMS_OF_USE.name, description, path: ROUTES.terms });

// Terms Of Use: there is no artboard, so it is the shared legal page in the inner pages' design (LegalPage),
// with its text in src/content/legal/terms.ts.
export default function TermsOfUsePage() {
  const origin = getEnv().SITE_URL;

  return (
    <div className="hp g site lg" id="top">
      <JsonLd
        data={graph(
          breadcrumbJsonLd(origin, [
            { name: "Home", path: ROUTES.home },
            { name: TERMS_OF_USE.name, path: ROUTES.terms },
          ]),
          webPageJsonLd(origin, { path: ROUTES.terms, name: TERMS_OF_USE.name, description, dateModified: TERMS_OF_USE.updated.iso }),
        )}
      />
      <a className="skip" href="#main">
        Skip to content
      </a>
      <SiteHeader />
      <main id="main">
        <LegalPage doc={TERMS_OF_USE} />
      </main>
      <SiteFooter />
      <IconSprite />
    </div>
  );
}
