import type { Metadata } from "next";
import { PartnersHero } from "@/components/modules/Partners/Hero/PartnersHero";
import { ProgramPaths } from "@/components/modules/Partners/Paths/ProgramPaths";
import { ProgramCompare } from "@/components/modules/Partners/Compare/ProgramCompare";
import { WhiteLabel } from "@/components/modules/Partners/WhiteLabel/WhiteLabel";
import { WhiteLabelSteps } from "@/components/modules/Partners/HowItWorks/WhiteLabelSteps";
import { Affiliate } from "@/components/modules/Partners/Affiliate/Affiliate";
import { CommissionTerms } from "@/components/modules/Partners/Commission/CommissionTerms";
import { PartnerTeam } from "@/components/modules/Partners/Team/PartnerTeam";
import { PartnerQuestions } from "@/components/modules/Partners/Faq/PartnerQuestions";
import { Apply } from "@/components/modules/Partners/Apply/Apply";
import { IconSprite } from "@/components/shared/IconSprite/IconSprite";
import { JsonLd } from "@/components/shared/JsonLd/JsonLd";
import { SiteFooter } from "@/components/shared/SiteFooter/SiteFooter";
import { SiteHeader } from "@/components/shared/SiteHeader/SiteHeader";
import { PARTNER_FAQ } from "@/content/partners/faq";
import { getEnv } from "@/env";
import { breadcrumbJsonLd, faqJsonLd, graph } from "@/lib/jsonLd";
import { ROUTES } from "@/lib/routes";
import { pageMetadata } from "@/lib/seo";
import "@/styles/home/index.css";
import "@/styles/partners/index.css";

export const metadata: Metadata = pageMetadata({
  title: "Partnership: White Label & Affiliate Programs",
  description:
    "Resell Naxified's design, development and growth work under your own brand, or refer a business and earn 20% of its first project. Both are free to join.",
  path: ROUTES.partners,
});

// Partnership (White Label & Affiliate), section by section in the order of its artboard on the design canvas.
export default function PartnersPage() {
  const origin = getEnv().SITE_URL;

  return (
    <div className="hp g site ptp" id="top">
      <JsonLd
        data={graph(
          breadcrumbJsonLd(origin, [
            { name: "Home", path: ROUTES.home },
            { name: "Partnership", path: ROUTES.partners },
          ]),
          faqJsonLd(PARTNER_FAQ),
        )}
      />
      <a className="skip" href="#main">
        Skip to content
      </a>
      <SiteHeader />
      <main id="main">
        <PartnersHero />
        <ProgramPaths />
        <ProgramCompare />
        <WhiteLabel />
        <WhiteLabelSteps />
        <Affiliate />
        <CommissionTerms />
        <PartnerTeam />
        <PartnerQuestions />
        <Apply />
      </main>
      <SiteFooter />
      <IconSprite />
    </div>
  );
}
