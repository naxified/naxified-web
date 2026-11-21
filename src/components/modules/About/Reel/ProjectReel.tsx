import Image from "next/image";
import Link from "next/link";
import { REEL_PROJECTS } from "@/content/about/reel";
import { PROJECTS } from "@/content/projects/projects";
import { ROUTES } from "@/lib/routes";
import { ReelMotion } from "./ReelMotion";

const pad = (n: number) => String(n).padStart(2, "0");

// 7 Selected projects (asked by the client, after Outcrowd's about page, with a project number in place of the
// year): a line about the work beside a big number. With JavaScript the stretch pins, the projects' screens slide
// in from the right and run past one after another as the page scrolls, each scrolling through its own homepage,
// while the number and the project's name follow the one in front (ReelMotion). Without it the projects stand in
// a list.
export function ProjectReel() {
  return (
    <section className="xp" id="projects" aria-labelledby="xp-h">
      <ReelMotion count={REEL_PROJECTS.length}>
        <div className="ax-w xp-st">
          <div className="xp-l">
            <span className="xa-lb">
              <i className="g-dia" />
              Selected Projects
            </span>
            <h2 className="xp-h" id="xp-h">
              Websites for accounting firms, staffing agencies, dental practices, travel and pet care brands,{" "}
              <span className="mu">each one built to bring in clients.</span>
            </h2>
            <div className="xp-nm" aria-hidden="true">
              <span className="xp-n">
                {REEL_PROJECTS.map((project, i) => (
                  <b key={project.id} data-i={i}>
                    {pad(i + 1)}
                  </b>
                ))}
              </span>
              <small>/{pad(PROJECTS.length)}</small>
            </div>
            <div className="xp-cp" aria-hidden="true">
              {REEL_PROJECTS.map((project, i) => (
                <div key={project.id} data-i={i}>
                  <span>{project.kicker}</span>
                  <strong>{project.name}</strong>
                </div>
              ))}
            </div>
            <Link className="btn btn-forest xp-all" href={ROUTES.projects}>
              See All {PROJECTS.length} Projects
              <span className="ic">
                <svg aria-hidden="true">
                  <use href="#i-arrow-up-right" />
                </svg>
              </span>
            </Link>
          </div>
          <ul className="xp-tr" aria-label="Selected projects">
            {REEL_PROJECTS.map((project, i) => (
              <li key={project.id} className="xp-c" data-i={i}>
                <Link href={project.href} className="xp-sc">
                  <span className="xp-bar" aria-hidden="true">
                    <i />
                    <i />
                    <i />
                  </span>
                  <span className="xp-pg">
                    <Image src={project.screen} alt={`${project.name} homepage, designed and built by Naxified`} sizes="(max-width: 640px) 90vw, 440px" />
                  </span>
                </Link>
                <p className="xp-ln">
                  <span>{project.kicker}</span>
                  <Link href={project.href}>{project.name}</Link>
                </p>
              </li>
            ))}
          </ul>
        </div>
      </ReelMotion>
    </section>
  );
}
