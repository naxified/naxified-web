import type { Metadata } from "next";
import { FeaturedReview } from "@/components/modules/Reviews/Featured/FeaturedReview";
import { ReviewsHero } from "@/components/modules/Reviews/Hero/ReviewsHero";
import { CameraReviews } from "@/components/modules/Reviews/Videos/CameraReviews";
import { WrittenReviews } from "@/components/modules/Reviews/Written/WrittenReviews";
import { StartProject } from "@/components/modules/Home/StartProject/StartProject";
import { IconSprite } from "@/components/shared/IconSprite/IconSprite";
import { JsonLd } from "@/components/shared/JsonLd/JsonLd";
import { SiteFooter } from "@/components/shared/SiteFooter/SiteFooter";
import { SiteHeader } from "@/components/shared/SiteHeader/SiteHeader";
import { getEnv } from "@/env";
import { breadcrumbJsonLd, graph } from "@/lib/jsonLd";
import { ROUTES } from "@/lib/routes";
import { pageMetadata } from "@/lib/seo";
import "@/styles/home/index.css";
import "@/styles/reviews/index.css";

export const metadata: Metadata = pageMetadata({
  title: "Client Reviews: 130+ Five-Star Reviews",
  description: "130+ five-star reviews since 2020. Watch seven Naxified clients on camera and read their written reviews, word for word, from six countries.",
  path: ROUTES.reviews,
});

// Reviews, section by section in the order of the "Reviews" artboard on the design canvas, closing with the
// start-a-project panel from Home. Only breadcrumbs are marked up: reviews a business shows about itself are
// not eligible for review rich results.
export default function ReviewsPage() {
  const origin = getEnv().SITE_URL;

  return (
    <div className="hp g site rv-pg" id="top">
      <JsonLd
        data={graph(
          breadcrumbJsonLd(origin, [
            { name: "Home", path: ROUTES.home },
            { name: "Reviews", path: ROUTES.reviews },
          ]),
        )}
      />
      <a className="skip" href="#main">
        Skip to content
      </a>
      <SiteHeader />
      <main id="main">
        <ReviewsHero />
        <FeaturedReview />
        <CameraReviews />
        <WrittenReviews />
        <StartProject />
      </main>
      <SiteFooter />
      <IconSprite />
    </div>
  );
}
