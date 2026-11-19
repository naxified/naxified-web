import { PROJECT_FOLDERS, PROJECTS } from "@/content/projects/projects";
import { SITE } from "@/content/site";
import { ProjectCard } from "./ProjectCard";
import { ProjectExplorer } from "./ProjectExplorer";

// 2 The portfolio: the folders and their projects, then the band that points to the full case studies.
export function ProjectLibrary() {
  const folders = [
    { id: "all", name: "All Projects", count: PROJECTS.length },
    ...PROJECT_FOLDERS.map((f) => ({ id: f.id, name: f.name, count: PROJECTS.filter((p) => p.folder === f.id).length })),
  ];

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
        <div className="p-band dkx hz" data-reveal>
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
    </section>
  );
}
