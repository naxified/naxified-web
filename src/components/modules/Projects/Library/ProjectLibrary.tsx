import Image from "next/image";
import { RevealOnView } from "@/components/shared/RevealOnView/RevealOnView";
import { PEEKS } from "@/content/projects/peeks";
import { PROJECT_FOLDERS, PROJECTS } from "@/content/projects/projects";
import { SITE } from "@/content/site";
import { ProjectCard } from "./ProjectCard";
import { ProjectExplorer } from "./ProjectExplorer";

// How many screens peek out of a folder.
const PEEK_COUNT = 3;
// Folders in the first row (three to a row on a laptop), whose peeks load with the page.
const FIRST_ROW = 3;

// 2 The portfolio: seven folders (all projects, then one per industry), each opening onto its projects, then
// the band that points to the full case studies.
export function ProjectLibrary() {
  const folders = [{ id: "all", name: "All Projects", line: "Every website in the portfolio" }, ...PROJECT_FOLDERS].map((folder, i) => {
    const inside = PROJECTS.filter((p) => folder.id === "all" || p.folder === folder.id);
    // "All Projects" peeks the first project of each folder, so it never shows the same screens as the folder beside it
    const peeking = folder.id === "all" ? PROJECT_FOLDERS.map((f) => PROJECTS.find((p) => p.folder === f.id)).filter((p) => p !== undefined) : inside;
    return {
      id: folder.id,
      name: folder.name,
      line: folder.line,
      count: inside.length,
      // small (about 200px wide): the top of each screen only (peeks.ts); the first row of folders is on screen at
      // once, so its peeks load straight away rather than pop in, and the rest load as they come near
      peeks: peeking
        .slice(0, PEEK_COUNT)
        .map((p) => (
          <Image key={p.id} src={PEEKS[p.id] ?? p.screen} alt="" sizes="(max-width: 640px) 50vw, 200px" loading={i < FIRST_ROW ? "eager" : "lazy"} />
        )),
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
