import { PROJECTS } from "../data/site";
import { useReveal } from "../hooks/useReveal";

function ProjectCard({ project }) {
  const ref = useReveal();

  return (
    <article className="project reveal" ref={ref}>
      <div
        className={`project-visual ${project.visualClass}`}
        aria-hidden="true"
      >
        <span className="project-initial">{project.initial}</span>
      </div>
      <div className="project-body">
        <div className="project-top">
          <h3>{project.title}</h3>
          <span className="project-year">{project.year}</span>
        </div>
        <p>{project.description}</p>
        <ul className="project-meta" aria-label="Tecnologias">
          {project.tags.map((tag) => (
            <li key={tag}>{tag}</li>
          ))}
        </ul>
        <a
          className="project-link"
          href={project.url}
          target="_blank"
          rel="noopener noreferrer"
        >
          Visitar site
          <span aria-hidden="true">→</span>
        </a>
      </div>
    </article>
  );
}

export function Projects() {
  const headerRef = useReveal();

  return (
    <section
      className="section projects"
      id="projects"
      aria-labelledby="projects-title"
    >
      <div className="section-inner">
        <header className="section-header reveal" ref={headerRef}>
          <p className="eyebrow">Projetos</p>
          <h2 id="projects-title">Trabalhos em destaque</h2>
          <p className="section-lead">
            Sites reais no ar — do briefing à publicação.
          </p>
        </header>

        <div className="projects-list">
          {PROJECTS.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      </div>
    </section>
  );
}
