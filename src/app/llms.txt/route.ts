import { CASE_STUDIES } from "@/content/projects/caseStudies";
import { SERVICE_PAGES } from "@/content/services/pages";
import { SITE } from "@/content/site";
import { getEnv } from "@/env";
import { llmsTxt } from "@/lib/llms";
import { ROUTES } from "@/lib/routes";
import { getHomeFaq } from "@/sanity/home";

// /llms.txt, for AI assistants and answer engines (AEO): what Naxified does, its pages and the Home questions,
// from the same content the pages render: the questions come from Sanity like the Home FAQ (falling back to the ones in
// code), so an editor's change reaches it with the same webhook. Built at build time, refreshed with the Sanity content.
export const dynamic = "force-static";

export async function GET() {
  const origin = getEnv().SITE_URL;
  const faq = await getHomeFaq();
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
          { name: "Privacy Policy", path: ROUTES.privacy, note: "What the site collects and how it is used." },
          { name: "Terms Of Use", path: ROUTES.terms, note: "The terms for using the site." },
        ],
      },
    ],
    faq,
  });
  return new Response(body, { headers: { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "public, max-age=3600" } });
}
