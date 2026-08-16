import { ContactBlock } from "../components/ContactBlock";
import { MediaImage, VideoMedia } from "../components/Media";
import { Reveal } from "../components/Reveal";
import type { Project } from "../data/projects";
import { projects } from "../data/projects";
import { routeHref } from "../lib/assets";

interface ProjectPageProps {
  project: Project;
}

export function ProjectPage({ project }: ProjectPageProps) {
  const nextProject = projects[(projects.findIndex((item) => item.slug === project.slug) + 1) % projects.length];

  return (
    <article className="project-page centered-project-page theme-black">
      <header className="project-hero">
        <div className="project-hero-meta micro">
          <span>0{project.id}</span>
          <span>{project.category}</span>
          <span>{project.year}</span>
        </div>
        <h1>{project.title}</h1>
        <div className="project-hero-media">
          <VideoMedia
            src={project.videos[0].src}
            poster={project.videos[0].poster}
            label={project.videos[0].alt}
            autoPlay
            loop
            preload="metadata"
          />
        </div>
      </header>

      <section className="project-gallery theme-black" aria-label={`${project.title} gallery`}>
        {project.videos.slice(1).map((video, index) => (
          <Reveal className="gallery-video" key={video.src}>
            <VideoMedia src={video.src} poster={video.poster} label={video.alt} autoPlay loop preload="metadata" />
            <p className="micro">Film / 0{index + 2}</p>
          </Reveal>
        ))}

        {project.images.length > 0 && (
          <div className="gallery-stills">
            {project.images.map((image, index) => (
              <Reveal key={image} className="gallery-still">
                <MediaImage src={image} alt={`${project.title}, still ${index + 1}`} />
              </Reveal>
            ))}
          </div>
        )}
      </section>

      <section className="next-project theme-forest">
        <p className="micro">Next / 0{nextProject.id}</p>
        <a href={routeHref(`/work/${nextProject.slug}`)}>
          <MediaImage src={nextProject.cover} alt={nextProject.coverAlt} />
          <span className="next-project-title">{nextProject.title}</span>
          <span className="next-project-arrow">↗</span>
        </a>
      </section>

      <ContactBlock />
    </article>
  );
}
