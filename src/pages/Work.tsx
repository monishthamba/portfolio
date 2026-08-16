import { useState } from "react";
import { VideoMedia } from "../components/Media";
import { Reveal } from "../components/Reveal";
import { projectCategories, projects } from "../data/projects";
import { routeHref } from "../lib/assets";

export function Work() {
  const [filter, setFilter] = useState<(typeof projectCategories)[number]>("All");
  const visibleProjects = filter === "All" ? projects : projects.filter((project) => project.category === filter);

  return (
    <section className="work-page centered-work-page theme-black">
      <header className="work-page-header">
        <p className="micro">Archive / {projects.length} projects</p>
        <h1>Work</h1>
      </header>

      <div className="work-filters" role="group" aria-label="Filter projects">
        {projectCategories.map((category) => (
          <button
            type="button"
            key={category}
            className={filter === category ? "is-active" : ""}
            aria-pressed={filter === category}
            onClick={() => setFilter(category)}
          >
            {category}
          </button>
        ))}
      </div>

      <div className="work-grid centered-work-grid" aria-live="polite">
        {visibleProjects.map((project) => (
          <Reveal className="work-grid-item" key={project.slug}>
            <div className="work-grid-image">
              <VideoMedia
                src={project.videos[0].src}
                poster={project.videos[0].poster}
                label={project.videos[0].alt}
                autoPlay
                loop
                preload="metadata"
              />
            </div>
            <a className="work-grid-meta" href={routeHref(`/work/${project.slug}`)}>
              <span>0{project.id}</span>
              <h2>{project.title}</h2>
              <p>{project.category} / {project.year}</p>
            </a>
          </Reveal>
        ))}
      </div>

      {visibleProjects.length === 0 && <p className="empty-filter">No work in this category yet.</p>}
    </section>
  );
}
