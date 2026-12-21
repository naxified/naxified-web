import Image from "next/image";
import Link from "next/link";
import { REEL_CATEGORY, REEL_PROJECTS } from "@/content/about/reel";
import { ROUTES } from "@/lib/routes";

// The folders of concept designs for made-up brands: their screens never say "built".
const CONCEPT_FOLDERS = new Set(["pools", "wellness"]);
import { ReelMotion } from "./ReelMotion";

// 7 Recent work, four projects (asked by the client, after Outcrowd's about page, with the kind of business in place of
// the year): a line about the work beside the project's category in large type. With JavaScript the stretch pins and the projects come one at
// a time as the page scrolls, each screen sliding in, scrolling through its own homepage and sliding away for the
// next, while the category and the project's name follow it (ReelMotion). Without it the projects stand in a list.
export function ProjectReel() {
  return (
    <section className="xp" id="projects" aria-labelledby="xp-h">
      <ReelMotion count={REEL_PROJECTS.length}>
        <div className="ax-w xp-st">
          <div className="xp-l">
            <span className="xa-lb">
              <i className="g-dia" />
              Recent Work
            </span>
            <h2 className="xp-h" id="xp-h">
              Websites for dental practices, pet care brands, pool builders, wellness studios and more,{" "}
              <span className="mu">each one built to bring in clients.</span>
            </h2>
            <div className="xp-nm" aria-hidden="true">
              <span className="xp-n">
                {REEL_PROJECTS.map((project, i) => (
                  <b key={project.id} data-i={i}>
                    {REEL_CATEGORY[project.folder]}
                  </b>
                ))}
              </span>
            </div>
            <div className="xp-cp" aria-hidden="true">
              {REEL_PROJECTS.map((project, i) => (
                <div key={project.id} data-i={i}>
                  <span>{project.kicker}</span>
                  <strong>{project.name}</strong>
                </div>
              ))}
            </div>
            <Link prefetch={false} className="btn btn-forest xp-all" href={ROUTES.projects}>
              See All Projects
              <span className="ic">
                <svg aria-hidden="true">
                  <use href="#i-arrow-up-right" />
                </svg>
              </span>
            </Link>
          </div>
          <ul className="xp-tr" aria-label="Recent work">
            {REEL_PROJECTS.map((project, i) => (
              <li key={project.id} className="xp-c" data-i={i}>
                <Link prefetch={false} href={project.href} className="xp-sc">
                  <span className="xp-bar" aria-hidden="true">
                    <i />
                    <i />
                    <i />
                  </span>
                  <span className="xp-pg">
                    <Image
                      src={project.screen}
                      alt={
                        CONCEPT_FOLDERS.has(project.folder)
                          ? `${project.name} concept homepage, designed by Naxified`
                          : `${project.name} homepage, designed and built by Naxified`
                      }
                      sizes="(max-width: 640px) 90vw, 440px"
                    />
                  </span>
                </Link>
                <p className="xp-ln">
                  <span>{project.kicker}</span>
                  <Link prefetch={false} href={project.href}>
                    {project.name}
                  </Link>
                </p>
              </li>
            ))}
          </ul>
        </div>
      </ReelMotion>
    </section>
  );
}
