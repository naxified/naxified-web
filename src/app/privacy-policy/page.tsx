import type { Metadata } from "next";
import { LegalPage } from "@/components/modules/Legal/LegalPage";
import { IconSprite } from "@/components/shared/IconSprite/IconSprite";
import { JsonLd } from "@/components/shared/JsonLd/JsonLd";
import { SiteFooter } from "@/components/shared/SiteFooter/SiteFooter";
import { SiteHeader } from "@/components/shared/SiteHeader/SiteHeader";
import { PRIVACY_POLICY } from "@/content/legal/privacy";
import { getEnv } from "@/env";
import { breadcrumbJsonLd, graph, webPageJsonLd } from "@/lib/jsonLd";
import { ROUTES } from "@/lib/routes";
import { pageMetadata } from "@/lib/seo";
import "@/styles/home/index.css";
import "@/styles/legal/index.css";

const description =
  "How Naxified handles your information: what our forms collect, why, who sees it, how long we keep it and your rights. No tracking cookies, never sold.";

export const metadata: Metadata = pageMetadata({ title: PRIVACY_POLICY.name, description, path: ROUTES.privacy });

// Privacy Policy: there is no artboard, so it is the shared legal page in the inner pages' design (LegalPage),
// with its text in src/content/legal/privacy.ts.
export default function PrivacyPolicyPage() {
  const origin = getEnv().SITE_URL;

  return (
    <div className="hp g site lg" id="top">
      <JsonLd
        data={graph(
          breadcrumbJsonLd(origin, [
            { name: "Home", path: ROUTES.home },
            { name: PRIVACY_POLICY.name, path: ROUTES.privacy },
          ]),
          webPageJsonLd(origin, { path: ROUTES.privacy, name: PRIVACY_POLICY.name, description, dateModified: PRIVACY_POLICY.updated.iso }),
        )}
      />
      <a className="skip" href="#main">
        Skip to content
      </a>
      <SiteHeader />
      <main id="main">
        <LegalPage doc={PRIVACY_POLICY} />
      </main>
      <SiteFooter />
      <IconSprite />
    </div>
  );
}
