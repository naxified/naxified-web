import { HOME_FAQ } from "@/content/home/faq";
import { CASE_STUDIES } from "@/content/projects/caseStudies";
import { SERVICE_PAGES } from "@/content/services/pages";
import { SITE } from "@/content/site";
import { getEnv } from "@/env";
import { llmsTxt } from "@/lib/llms";
import { ROUTES } from "@/lib/routes";

// /llms.txt, for AI assistants and answer engines (AEO): what Naxified does, its pages and the Home questions,
// from the same content the pages render. Built once at build time, like the sitemap.
export const dynamic = "force-static";

export function GET() {
  const origin = getEnv().SITE_URL;
  const body = llmsTxt({
    origin,
    name: SITE.name,
    summary: `${SITE.name} is a design, development and growth agency. ${SITE.description}`,
    about: [
      `${SITE.name} (${SITE.legalName}) works with clients in ${SITE.areaServed.join(", ")}.`,
      `Contact: ${SITE.email}, ${SITE.phone} (call or WhatsApp). Book a free call: ${SITE.links.bookCall}`,
    ],
    sections: [
      {
        title: "Services",
        links: [
          { name: "All services", path: ROUTES.services, note: "Every Naxified service in one place." },
          ...SERVICE_PAGES.map((page) => ({ name: page.name, path: `${ROUTES.services}/${page.slug}`, note: page.description })),
        ],
      },
      {
        title: "Work",
        links: [
          { name: "Projects", path: ROUTES.projects, note: "The website portfolio, filed by industry." },
          ...CASE_STUDIES.map((study) => ({ name: `${study.name} case study`, path: `${ROUTES.projects}/${study.slug}`, note: study.description })),
        ],
      },
      {
        title: "Company",
        links: [
          { name: "About", path: ROUTES.about, note: "Who Naxified is, the team and the clients it works with." },
          { name: "Reviews", path: ROUTES.reviews, note: "Client reviews, on camera and in writing." },
          { name: "Partnership", path: ROUTES.partners, note: "White label and affiliate programs for agencies and referrers." },
          { name: "Contact", path: ROUTES.contact, note: "The project form, email, phone, WhatsApp and the offices." },
        ],
      },
    ],
    faq: HOME_FAQ,
  });
  return new Response(body, { headers: { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "public, max-age=3600" } });
}
