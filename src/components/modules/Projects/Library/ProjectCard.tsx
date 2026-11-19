import Image from "next/image";
import type { Project } from "@/content/projects/projects";

type ProjectCardProps = { project: Project };

// One project: its full homepage in a window that scrolls through it on hover, the industry and place, the
// name, and why the first screen works. Links to the case study, or to the Dribbble profile for now.
export function ProjectCard({ project }: ProjectCardProps) {
  const external = /^https?:/.test(project.href);
  return (
    <a className="pj-c" href={project.href} {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
      <span className="qvp">
        <Image src={project.screen} alt={`${project.name} homepage, designed by Naxified`} sizes="(max-width: 640px) 92vw, (max-width: 1180px) 44vw, 330px" />
        <span className="p-lab s-glass" aria-hidden="true">
          Hover To Scroll
        </span>
      </span>
      <span className="qmt">
        <span>
          <span className="qk">{project.kicker}</span>
          <h3>{project.name}</h3>
        </span>
        <span className="qgo" aria-hidden="true">
          <svg>
            <use href="#i-arrow-up-right" />
          </svg>
        </span>
      </span>
      <p>{project.text}</p>
    </a>
  );
}
