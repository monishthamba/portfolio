import { ContactBlock } from "../components/ContactBlock";
import { MediaImage, VideoMedia } from "../components/Media";
import { Reveal } from "../components/Reveal";
import { projects } from "../data/projects";
import { site } from "../data/site";
import { routeHref } from "../lib/assets";

export function Home() {
  return (
    <>
      <section className="hero centered-hero theme-forest" aria-labelledby="hero-title">
        <div className="hero-meta micro">
          <span>{site.role}</span>
          <span>{site.location}</span>
          <span>{site.availability}</span>
        </div>
        <h1 className="hero-title" id="hero-title">
          <span>Monish</span>
          <span>Thamba</span>
        </h1>
        <div className="hero-media">
          <VideoMedia
            src="/media/home/main-video.mp4"
            label="Monish Thamba showreel"
            autoPlay
            loop
            preload="auto"
          />
        </div>
      </section>

      <section className="selected-work centered-work theme-black" aria-labelledby="selected-work-title">
        <div className="centered-section-heading">
          <p className="micro">Selected work / 01—06</p>
          <h2 id="selected-work-title">Work</h2>
        </div>

        <div className="project-composition centered-projects">
          {projects.map((project) => (
            <Reveal className="project-card centered-project-card" key={project.slug}>
              <div className="project-image-wrap">
                <VideoMedia
                  src={project.videos[0].src}
                  poster={project.videos[0].poster}
                  label={project.videos[0].alt}
                  autoPlay
                  loop
                  preload="metadata"
                />
              </div>
              <a className="project-info" href={routeHref(`/work/${project.slug}`)}>
                <span className="project-number">0{project.id}</span>
                <h3>{project.title}</h3>
                <p>{project.category} / {project.year}</p>
              </a>
            </Reveal>
          ))}
        </div>

        <a className="centered-work-link text-link" href={routeHref("/work")}>View all work ↗</a>
      </section>

      <section className="home-about-preview theme-cream" aria-label="About Monish Thamba">
        <div className="centered-section-heading">
          <p className="micro">Behind the camera</p>
          <h2>About</h2>
        </div>
        <div className="about-preview-images">
          <MediaImage src={site.about.portrait} alt="Monish Thamba working with a cinema camera" />
          <MediaImage src={site.about.onSet} alt="Monish Thamba filming a subject on set" />
        </div>
        <a className="text-link" href={routeHref("/about")}>About Monish ↗</a>
      </section>

      <ContactBlock />
    </>
  );
}
