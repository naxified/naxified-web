import Image from "next/image";
import Link from "next/link";
import { ROUTES } from "@/lib/routes";
import showcaseSceneCayman from "@/assets/home/showcase/scene-cayman.jpg";
import showcaseSceneCulturefit from "@/assets/home/showcase/scene-culturefit.jpg";
import showcaseSceneFluffy from "@/assets/home/showcase/scene-fluffy.jpg";
import showcaseSceneGpa from "@/assets/home/showcase/scene-gpa.jpg";
import showcaseSceneGrace from "@/assets/home/showcase/scene-grace.jpg";

// 6 Selected work: brand-colour case cards, desktop display + iPhone per project, display scrolls on hover
export function CaseStudies() {
  return (
    <div className="site s-embed">
      <section className="zsec zpa" id="work" aria-labelledby="wk-h">
        <div className="zwrap">
          <div className="s-head">
            <div>
              <span className="s-tag">
                <i />
                Selected Work
              </span>
              <h2 className="s-h2">
                Real Websites,
                <span className="it" data-two>
                  Shown In Full.
                </span>
              </h2>
            </div>
            <div className="zr">
              <p className="s-lead">
                Accounting firms, recruiters, dental practices, travel and pet care brands. Each one designed around the visitor it has to win.
              </p>
              <Link className="btn btn-forest btn-sm" href={ROUTES.projects}>
                View All Projects
                <span className="ic">
                  <svg aria-hidden="true">
                    <use href="#i-arrow-up-right" />
                  </svg>
                </span>
              </Link>
            </div>
          </div>
          <div className="zstack">
            <article className="wcard zfo dkx" style={{ top: "112px" }}>
              <div className="zct">
                <span className="zno" aria-hidden="true">
                  01
                </span>
                <span className="zmeta">Accounting · Edmonton, Canada</span>
                <h3>GPA LLP</h3>
                <p className="zwhy">
                  Serif italics soften a numbers business, and a real client review sits right beside &quot;Book a consultation&quot;, where doubt shows up.
                </p>
                <div className="zchips">
                  <span className="s-chip zd">Website Design</span>
                  <span className="s-chip zd">Desktop + Mobile</span>
                </div>
                <div className="zend">
                  <Link className="btn btn-white btn-sm" href={ROUTES.caseStudy.gpa}>
                    Read The Case Study
                    <span className="ic">
                      <svg aria-hidden="true">
                        <use href="#i-arrow-up-right" />
                      </svg>
                    </span>
                  </Link>
                </div>
              </div>
              <div className="zim">
                <Image sizes="792px" src={showcaseSceneGpa} alt="GPA LLP website, designed by Naxified" />
              </div>
            </article>
            <article className="wcard zmi" style={{ top: "130px" }}>
              <div className="zct">
                <span className="zno" aria-hidden="true">
                  02
                </span>
                <span className="zmeta">Recruiting · Chicago, Nationwide</span>
                <h3>CultureFit Talent Partners</h3>
                <p className="zwhy">One hand-circled word carries the promise, and two buttons split employers from candidates on the first screen.</p>
                <div className="zchips">
                  <span className="s-chip">Website Design</span>
                  <span className="s-chip">Desktop + Mobile</span>
                </div>
                <div className="zend">
                  <Link className="btn btn-forest btn-sm" href={ROUTES.projects}>
                    View The Project
                    <span className="ic">
                      <svg aria-hidden="true">
                        <use href="#i-arrow-up-right" />
                      </svg>
                    </span>
                  </Link>
                </div>
              </div>
              <div className="zim">
                <Image sizes="792px" src={showcaseSceneCulturefit} alt="CultureFit Talent Partners website, designed by Naxified" />
              </div>
            </article>
            <article className="wcard zik dkx" style={{ top: "148px" }}>
              <div className="zct">
                <span className="zno" aria-hidden="true">
                  03
                </span>
                <span className="zmeta">Tours And Travel · Grand Cayman, Cayman Islands</span>
                <h3>Cayman Exquisite Excursions</h3>
                <p className="zwhy">
                  Booking starts in the hero. Excursion, date, length and guests sit above the fold, with the refund promise right under the button.
                </p>
                <div className="zchips">
                  <span className="s-chip zd">Design And Development</span>
                  <span className="s-chip zd">Desktop + Mobile</span>
                </div>
                <div className="zend">
                  <Link className="btn btn-white btn-sm" href={ROUTES.projects}>
                    View The Project
                    <span className="ic">
                      <svg aria-hidden="true">
                        <use href="#i-arrow-up-right" />
                      </svg>
                    </span>
                  </Link>
                </div>
              </div>
              <div className="zim">
                <Image sizes="792px" src={showcaseSceneCayman} alt="Cayman Exquisite Excursions website, designed by Naxified" />
              </div>
            </article>
            <article className="wcard zmn" style={{ top: "166px" }}>
              <div className="zct">
                <span className="zno" aria-hidden="true">
                  04
                </span>
                <span className="zmeta">Dental Practice · Framingham, Massachusetts</span>
                <h3>Grace Dental</h3>
                <p className="zwhy">A two-part headline sets the promise, while the award, phone number and review score all sit inside the first screen.</p>
                <div className="zchips">
                  <span className="s-chip">Website Design</span>
                  <span className="s-chip">Desktop + Mobile</span>
                </div>
                <div className="zend">
                  <Link className="btn btn-forest btn-sm" href={ROUTES.projects}>
                    View The Project
                    <span className="ic">
                      <svg aria-hidden="true">
                        <use href="#i-arrow-up-right" />
                      </svg>
                    </span>
                  </Link>
                </div>
              </div>
              <div className="zim">
                <Image sizes="792px" src={showcaseSceneGrace} alt="Grace Dental website, designed by Naxified" />
              </div>
            </article>
            <article className="wcard zfo dkx" style={{ top: "184px" }}>
              <div className="zct">
                <span className="zno" aria-hidden="true">
                  05
                </span>
                <span className="zmeta">Mobile Pet Grooming · Long Island, New York</span>
                <h3>Fluffy Puppy Mobile Salon</h3>
                <p className="zwhy">The van is the hero because the van is the service. Booking and the rating sit under one short promise.</p>
                <div className="zchips">
                  <span className="s-chip zd">Design And Development</span>
                  <span className="s-chip zd">Desktop + Mobile</span>
                </div>
                <div className="zend">
                  <Link className="btn btn-white btn-sm" href={ROUTES.projects}>
                    View The Project
                    <span className="ic">
                      <svg aria-hidden="true">
                        <use href="#i-arrow-up-right" />
                      </svg>
                    </span>
                  </Link>
                </div>
              </div>
              <div className="zim">
                <Image sizes="792px" src={showcaseSceneFluffy} alt="Fluffy Puppy Mobile Salon website, designed by Naxified" />
              </div>
            </article>
          </div>
        </div>
      </section>
    </div>
  );
}
