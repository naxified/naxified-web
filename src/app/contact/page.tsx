import type { Metadata } from "next";
import { DirectContact } from "@/components/modules/Contact/Direct/DirectContact";
import { ContactQuestions } from "@/components/modules/Contact/Faq/ContactQuestions";
import { ContactHero } from "@/components/modules/Contact/Hero/ContactHero";
import { Offices } from "@/components/modules/Contact/Offices/Offices";
import { IconSprite } from "@/components/shared/IconSprite/IconSprite";
import { JsonLd } from "@/components/shared/JsonLd/JsonLd";
import { SiteFooter } from "@/components/shared/SiteFooter/SiteFooter";
import { SiteHeader } from "@/components/shared/SiteHeader/SiteHeader";
import { CONTACT_FAQ, OFFICES } from "@/content/contact/contact";
import { getEnv } from "@/env";
import { breadcrumbJsonLd, contactPageJsonLd, faqJsonLd, graph } from "@/lib/jsonLd";
import { ROUTES } from "@/lib/routes";
import { pageMetadata } from "@/lib/seo";
import "@/styles/home/index.css";
import "@/styles/contact/index.css";

export const metadata: Metadata = pageMetadata({
  title: "Contact Us: Start Your Website Project",
  description:
    "Tell Naxified about your project. Habib reads every message and replies with honest advice, a free 30 minute call and a fixed quote. Email, call or WhatsApp.",
  path: ROUTES.contact,
});

// Contact Us, section by section in the order of the "Contact Us" artboard on the design canvas.
export default function ContactPage() {
  const origin = getEnv().SITE_URL;

  return (
    <div className="hp g site ct" id="top">
      <JsonLd
        data={graph(
          breadcrumbJsonLd(origin, [
            { name: "Home", path: ROUTES.home },
            { name: "Contact Us", path: ROUTES.contact },
          ]),
          contactPageJsonLd(origin, ROUTES.contact, OFFICES),
          faqJsonLd(CONTACT_FAQ),
        )}
      />
      <a className="skip" href="#main">
        Skip to content
      </a>
      <SiteHeader />
      <main id="main">
        <ContactHero />
        <DirectContact />
        <Offices />
        <ContactQuestions />
      </main>
      <SiteFooter />
      <IconSprite />
    </div>
  );
}
