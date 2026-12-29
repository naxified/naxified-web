import Image from "next/image";
import { RevealOnView } from "@/components/shared/RevealOnView/RevealOnView";
import { PROJECT_PEEKS } from "@/content/projects/peeks";
import { PROJECT_FOLDERS, PROJECTS } from "@/content/projects/projects";
import { SITE } from "@/content/site";
import { ProjectCard } from "./ProjectCard";
import { ProjectExplorer } from "./ProjectExplorer";

// How many screens peek out of a folder.
const PEEKS = 3;
// The folders of the first row: their peeks are on screen with the banner, so they load at once rather than pop in.
const FIRST_ROW = 3;

// 2 The portfolio: seven folders (all projects, then one per industry), each opening onto its projects, then
// the band that points to the full case studies.
export function ProjectLibrary() {
  const folders = [{ id: "all", name: "All Projects", line: "Every website in the portfolio" }, ...PROJECT_FOLDERS].map((folder, index) => {
    const inside = PROJECTS.filter((p) => folder.id === "all" || p.folder === folder.id);
    // "All Projects" peeks the first project of each folder, so it never shows the same screens as the folder beside it
    const peeking = folder.id === "all" ? PROJECT_FOLDERS.map((f) => PROJECTS.find((p) => p.folder === f.id)).filter((p) => p !== undefined) : inside;
    return {
      id: folder.id,
      name: folder.name,
      line: folder.line,
      count: inside.length,
      peeks: peeking
        .slice(0, PEEKS)
        .map((p) => <Image key={p.id} src={PROJECT_PEEKS[p.id] ?? p.screen} alt="" sizes="180px" loading={index < FIRST_ROW ? "eager" : "lazy"} />),
    };
  });

  return (
    <section className="zsec zpa pj" id="projects" aria-labelledby="pj-h">
      <div className="zwrap">
        <h2 className="sr-only" id="pj-h">
          All Projects
        </h2>
        <ProjectExplorer
          folders={folders}
          cardFolders={PROJECTS.map((p) => p.folder)}
          cards={PROJECTS.map((p) => (
            <ProjectCard key={p.id} project={p} />
          ))}
        />
        {/* every case study as a plain link: the cards above are only in the page once their folder is open, so search
            engines found most studies through one another, many clicks deep (audit, 29 Dec) */}
        <ul hidden>
          {PROJECTS.map((p) => (
            <li key={p.id}>
              <a href={p.href}>{p.name}</a>
            </li>
          ))}
        </ul>
        {/* its light, words and button come in once seen (RevealOnView, 04-anim2.css), so the scroll reveal leaves it */}
        <div className="p-band dkx hz" data-no-reveal>
          <span className="hz-fx" aria-hidden="true">
            <span className="gr" />
          </span>
          <div>
            <span className="s-tag dk">More Work</span>
            <h3>
              Full Case Studies On<span className="it"> Behance And Dribbble.</span>
            </h3>
            <p>Every project above has a full presentation with desktop, tablet and mobile screens.</p>
          </div>
          <div className="qacts">
            <a className="btn btn-white" href={SITE.social.dribbble} target="_blank" rel="noopener noreferrer">
              Dribbble
              <span className="ic">
                <svg aria-hidden="true">
                  <use href="#i-arrow-up-right" />
                </svg>
              </span>
            </a>
          </div>
        </div>
      </div>
      <RevealOnView items=".p-band" />
    </section>
  );
}
