import { Fragment, type ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import avatarsA1 from "@/assets/home/avatars/a1.webp";
import avatarsA4 from "@/assets/home/avatars/a4.webp";
import avatarsA5 from "@/assets/home/avatars/a5.webp";
import { SITE } from "@/content/site";
import { ROUTES } from "@/lib/routes";
import { HeroLight } from "./HeroLight";

type PageHeroProps = {
  // the page's name in the breadcrumb
  crumb: string;
  // the pages between Home and this one, linked (a case study passes Projects)
  trail?: { name: string; href: string }[];
  title: ReactNode;
  // the second line of the heading, in the green gradient
  accent: ReactNode;
  lead: ReactNode;
  // the two buttons and the review proof; a case study leaves them out (asked by the client)
  actions?: boolean;
  // the second button, when it is not the free call (an internal page, e.g. About's "See Our Work")
  secondary?: { label: string; href: string; icon: string };
  // anything the page adds under the lead, or under the review proof when there is one (a case study's facts)
  children?: ReactNode;
};

// The inner pages' hero, from the "Services · Overview" artboard: breadcrumb, the promise, two ways in and the
// review proof, on the fluted light ground that follows the pointer. Every page that uses it loads the
// matching rules from its own stylesheet (.p-hero and friends).
export function PageHero({ crumb, trail = [], title, accent, lead, actions = true, secondary, children }: PageHeroProps) {
  return (
    <section className="p-hero">
      <div className="p-dawn" aria-hidden="true" />
      <HeroLight />
      <div className="zwrap p-center">
        <nav className="p-crumb" aria-label="Breadcrumb">
          <Link prefetch={false} href={ROUTES.home}>
            Home
          </Link>
          <i aria-hidden="true" />
          {trail.map((step) => (
            <Fragment key={step.href}>
              <Link prefetch={false} href={step.href}>
                {step.name}
              </Link>
              <i aria-hidden="true" />
            </Fragment>
          ))}
          <b aria-current="page">{crumb}</b>
        </nav>
        <h1 className="p-h1">
          {title}
          <span className="it">{accent}</span>
        </h1>
        <p className="s-lead">{lead}</p>
        {actions && (
          <>
            <div className="p-acts">
              <Link prefetch={false} className="btn btn-forest" href={ROUTES.contact}>
                Start A Project
                <span className="ic">
                  <svg aria-hidden="true">
                    <use href="#i-arrow-up-right" />
                  </svg>
                </span>
              </Link>
              {secondary ? (
                <Link prefetch={false} className="btn btn-white" href={secondary.href}>
                  {secondary.label}
                  <span className="ic">
                    <svg aria-hidden="true">
                      <use href={`#i-${secondary.icon}`} />
                    </svg>
                  </span>
                </Link>
              ) : (
                <a className="btn btn-white" href={SITE.links.bookCall} target="_blank" rel="noopener noreferrer">
                  Book A Free Call
                  <span className="ic">
                    <svg aria-hidden="true">
                      <use href="#i-calendar-check" />
                    </svg>
                  </span>
                </a>
              )}
            </div>
            <div className="p-mini">
              <span className="qavs">
                <Image src={avatarsA1} alt="" sizes="34px" />
                <Image src={avatarsA4} alt="" sizes="34px" />
                <Image src={avatarsA5} alt="" sizes="34px" />
              </span>
              <span className="qst" role="img" aria-label="Five stars">
                {[0, 1, 2, 3, 4].map((i) => (
                  <svg key={i} aria-hidden="true">
                    <use href="#i-star-f" />
                  </svg>
                ))}
              </span>
              <span>
                <b>130+</b> five-star reviews since 2020
              </span>
            </div>
          </>
        )}
        {children}
      </div>
    </section>
  );
}
