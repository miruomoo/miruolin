import BorderGlow from "@/ui/BorderGlow";
import { projects } from "@/data/projects";

const MESH_COLORS = ["#ffffff", "#a3a3a3", "#525252"];

export function Projects() {
  return (
    <section id="projects" className="mx-auto w-full max-w-4xl scroll-mt-20 px-6 py-14 sm:py-20">
      <h2 className="mb-8 type-label text-muted">
        Projects
      </h2>
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        {projects.map((project) => (
          <BorderGlow
            key={project.name}
            backgroundColor="var(--card-bg)"
            borderRadius={20}
            glowColor="0 0 70"
            colors={MESH_COLORS}
            edgeSensitivity={35}
            glowIntensity={0.9}
            glowRadius={32}
          >
            <div className="flex h-full flex-col gap-4 p-6 sm:p-7">
              <div className="flex flex-col gap-1">
                <h3 className="font-serif type-title text-fg">
                  {project.name}
                </h3>
                <p className="type-label text-muted">{project.tagline}</p>
              </div>
              <p className="type-body leading-relaxed text-fg/80">
                {project.description}
              </p>
              <ul className="mt-auto flex flex-wrap gap-y-1 pt-2">
                {project.tech.map((t) => (
                  <li
                    key={t}
                    className="border-l border-border px-2 first:border-l-0 first:pl-0 type-caption text-muted"
                  >
                    {t}
                  </li>
                ))}
              </ul>
              <div className="flex gap-4 pt-2 type-label">
                {project.github && (
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-fg transition-opacity hover:opacity-60"
                  >
                    GitHub ↗
                  </a>
                )}
                {!project.github && (
                  <p
                    className="text-muted"
                  >
                    Closed Source
                  </p>
                )}
                {project.live && (
                  <a
                    href={project.live}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-accent transition-opacity hover:opacity-70"
                  >
                    Live ↗
                  </a>
                )}
              </div>
            </div>
          </BorderGlow>
        ))}
      </div>
    </section>
  );
}
