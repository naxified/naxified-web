import Image from "next/image";
import Link from "next/link";
import { ROUTES } from "@/lib/routes";
import { HeroLight } from "@/components/shared/PageHero/HeroLight";
import { SITE } from "@/content/site";
import avatarsA1 from "@/assets/home/avatars/a1.webp";
import avatarsA2 from "@/assets/home/avatars/a2.webp";
import avatarsA4 from "@/assets/home/avatars/a4.webp";
import avatarsA5 from "@/assets/home/avatars/a5.webp";

// The "AI Automation" service page's sections, from its artboard on the design canvas (converted from the design's
// markup; the questions carry data-t* attributes that ServiceToggles drives).
export function AutomationSections() {
  return (
    <>
      <div>
        <section className="n-sh n-shx" aria-labelledby="h1">
          <HeroLight />
          <div className="n-w">
            <nav className="n-crumb" aria-label="Breadcrumb">
              <Link href={ROUTES.home}>Home</Link>
              <i aria-hidden="true" />
              <Link href={ROUTES.services}>Services</Link>
              <i aria-hidden="true" />
              <b aria-current="page">AI Automation</b>
            </nav>
            <span className="s-tag">
              <i />
              Customer Journey Automation
            </span>
            <h1 className="n-h1" id="h1">
              AI Automation
              <br />
              <span className="n-mu">Every Lead, Every Step.</span>
            </h1>
            <div className="rw">
              <p className="n-lead">
                We automate your customer journey, from the first inquiry to the repeat booking. An AI assistant trained on your business answers, books and
                follows up, day and night.
              </p>
              <div className="rt">
                <div className="n-acts">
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
                <div className="n-trust">
                  <span className="n-avs" aria-hidden="true">
                    <Image src={avatarsA1} sizes="48px" alt="" />
                    <Image src={avatarsA4} sizes="48px" alt="" />
                    <Image src={avatarsA5} sizes="48px" alt="" />
                    <Image src={avatarsA2} sizes="48px" alt="" />
                  </span>
                  <span>
                    <span className="n-stars" role="img" aria-label="Five stars">
                      <svg className="" aria-hidden="true">
                        <use href="#i-star-f" />
                      </svg>
                      <svg className="" aria-hidden="true">
                        <use href="#i-star-f" />
                      </svg>
                      <svg className="" aria-hidden="true">
                        <use href="#i-star-f" />
                      </svg>
                      <svg className="" aria-hidden="true">
                        <use href="#i-star-f" />
                      </svg>
                      <svg className="" aria-hidden="true">
                        <use href="#i-star-f" />
                      </svg>
                    </span>
                    <br />
                    <b>130+ five-star reviews</b> from clients in 6 countries
                  </span>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>
    </>
  );
}
