import { projects, type Project } from "@/data/projects";
import { ProjectDemo } from "./ProjectDemo";

const BASE = process.env.NODE_ENV === "production" ? "/miruolin" : "";

function ProjectLink({ href, label }: { href: string; label: string }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="group/link inline-flex items-center gap-1 text-fg transition-opacity hover:opacity-60"
    >
      {label}
      <span
        aria-hidden="true"
        className="inline-block transition-transform duration-200 group-hover/link:rotate-45 group-focus-visible/link:rotate-45 motion-reduce:transition-none"
      >
        ↗
      </span>
    </a>
  );
}

function ProjectCard({ project }: { project: Project }) {
  const { demo } = project;

  return (
    <article
      className={`isolate min-w-0 overflow-hidden rounded-2xl border border-border bg-bg ${demo ? "col-span-full" : ""}`}
    >
      {demo && (
        <div className="border-b border-border">
          <ProjectDemo
            projectName={project.name}
            src={`${BASE}${demo.src}`}
            poster={`${BASE}${demo.poster}`}
            width={demo.width}
            height={demo.height}
          />
        </div>
      )}
      <div className="flex flex-col gap-4 p-5 sm:p-6">
        <header className="flex flex-col gap-1">
          <h3 className="font-serif type-title leading-tight text-fg">
            {project.name}
          </h3>
          <p className="type-label text-fg/65">{project.tagline}</p>
        </header>
        <p className="max-w-prose type-body leading-relaxed text-fg/80">
          {project.description}
        </p>
        <footer className="mt-1 flex flex-wrap items-baseline gap-x-4 gap-y-2 border-t border-border pt-3">
          <ul className="flex flex-wrap gap-x-3 gap-y-1 type-caption text-fg/65">
            {project.tech.map((technology) => (
              <li key={technology}>{technology}</li>
            ))}
          </ul>
          {(project.github || project.closedSource || project.live) && (
            <div className="ml-auto flex flex-wrap items-baseline gap-x-4 gap-y-2 type-label">
              {project.github ? (
                <ProjectLink href={project.github} label="GitHub" />
              ) : project.closedSource && (
                <p className="type-caption text-fg/65">Closed Source</p>
              )}
              {project.live && (
                <ProjectLink href={project.live} label="Visit" />
              )}
            </div>
          )}
        </footer>
      </div>
    </article>
  );
}

export function Projects() {
  return (
    <section id="projects" className="mx-auto w-full max-w-4xl scroll-mt-20 px-6 py-14 sm:py-20">
      <h2 className="mb-6 type-label text-fg/65">
        Projects
      </h2>
      <div className="grid grid-cols-1 items-start gap-5 md:grid-cols-2">
        {projects.map((project) => (
          <ProjectCard key={project.name} project={project} />
        ))}
      </div>
    </section>
  );
}
