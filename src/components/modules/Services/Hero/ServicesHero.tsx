import Image from "next/image";
import Link from "next/link";
import avatarsA1 from "@/assets/home/avatars/a1.jpg";
import avatarsA4 from "@/assets/home/avatars/a4.jpg";
import avatarsA5 from "@/assets/home/avatars/a5.jpg";
import { SITE } from "@/content/site";
import { ROUTES } from "@/lib/routes";
import { HeroLight } from "./HeroLight";

// 1 Hero: breadcrumb, the promise, two ways in and the review proof, on the fluted light ground.
export function ServicesHero() {
  return (
    <section className="p-hero">
      <div className="p-dawn" aria-hidden="true" />
      <HeroLight />
      <div className="zwrap p-center">
        <nav className="p-crumb" aria-label="Breadcrumb">
          <Link href={ROUTES.home}>Home</Link>
          <i aria-hidden="true" />
          <b aria-current="page">Services</b>
        </nav>
        <h1 className="p-h1">
          Brand, Website And Growth,<span className="it">Built To Work Together.</span>
        </h1>
        <p className="s-lead">
          Seven services across design, development and growth. Use one, or combine them, and the same studio carries your project from the first sketch to the
          first lead.
        </p>
        <div className="p-acts">
          <Link className="btn btn-forest" href={ROUTES.contact}>
            Start A Project
            <span className="ic">
              <svg aria-hidden="true">
                <use href="#i-arrow-up-right" />
              </svg>
            </span>
          </Link>
          <a className="btn btn-white" href={SITE.links.bookCall} target="_blank" rel="noopener noreferrer">
            Book A Free Call
            <span className="ic">
              <svg aria-hidden="true">
                <use href="#i-calendar-check" />
              </svg>
            </span>
          </a>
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
      </div>
    </section>
  );
}
