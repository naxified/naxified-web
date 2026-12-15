import type { Metadata } from "next";
import { ProjectReel } from "@/components/modules/About/Reel/ProjectReel";
import { ClientMap } from "@/components/modules/About/ClientMap/ClientMap";
import { ClientLogos } from "@/components/modules/About/Clients/ClientLogos";
import { AboutHero } from "@/components/modules/About/Hero/AboutHero";
import { Mission } from "@/components/modules/About/Mission/Mission";
import { AboutReviews } from "@/components/modules/About/Reviews/AboutReviews";
import { AboutServices } from "@/components/modules/About/Services/AboutServices";
import { Team } from "@/components/modules/About/Team/Team";
import { WhyClients } from "@/components/modules/About/Why/WhyClients";
import { WhoWeAre } from "@/components/modules/About/Who/WhoWeAre";
import { StartProject } from "@/components/modules/Home/StartProject/StartProject";
import { IconSprite } from "@/components/shared/IconSprite/IconSprite";
import { JsonLd } from "@/components/shared/JsonLd/JsonLd";
import { SiteFooter } from "@/components/shared/SiteFooter/SiteFooter";
import { SiteHeader } from "@/components/shared/SiteHeader/SiteHeader";
import { TEAM } from "@/content/about/team";
import { getEnv } from "@/env";
import { aboutPageJsonLd, breadcrumbJsonLd, graph } from "@/lib/jsonLd";
import { ROUTES } from "@/lib/routes";
import { pageMetadata } from "@/lib/seo";
import "@/styles/home/index.css";
import "@/styles/about/index.css";

export const metadata: Metadata = pageMetadata({
  title: "About Us: Web Design & Growth Studio",
  description:
    "Naxified is a design, development and growth studio. Since 2020 we have helped businesses in six countries look established, get found online and run smarter.",
  path: ROUTES.about,
});

// About Us, section by section in the order of the "About Us" artboard on the design canvas, under the inner
// pages' banner (asked by the client).
export default function AboutPage() {
  const origin = getEnv().SITE_URL;

  return (
    <div className="hp g site ab" id="top">
      <JsonLd
        data={graph(
          breadcrumbJsonLd(origin, [
            { name: "Home", path: ROUTES.home },
            { name: "About Us", path: ROUTES.about },
          ]),
          aboutPageJsonLd(origin, ROUTES.about, TEAM),
        )}
      />
      <a className="skip" href="#main">
        Skip to content
      </a>
      <SiteHeader />
      <main id="main">
        <AboutHero />
        <WhoWeAre />
        <ClientLogos />
        <Mission />
        <Team />
        <AboutServices />
        <WhyClients />
        <ClientMap />
        <ProjectReel />
        <AboutReviews />
        <StartProject />
      </main>
      <SiteFooter />
      <IconSprite />
    </div>
  );
}
