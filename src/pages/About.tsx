import { ContactBlock } from "../components/ContactBlock";
import { MediaImage } from "../components/Media";
import { site } from "../data/site";

export function About() {
  return (
    <>
      <section className="about-hero centered-about-hero theme-forest">
        <p className="micro">About</p>
        <h1>Monish Thamba</h1>
        <div className="about-main-portrait">
          <MediaImage src={site.about.portrait} alt="Monish Thamba holding a cinema camera" eager />
        </div>
      </section>

      <section className="about-bio centered-about-bio theme-cream">
        <p className="micro">Photographer / Filmmaker</p>
        <p className="about-bio-lead">
          Pune-based. Working across portraits, campaigns, events and film.
        </p>
      </section>

      <section className="about-on-set theme-black">
        <MediaImage src={site.about.onSet} alt="Monish Thamba filming a portrait on set" />
        <p className="micro">On set / In frame</p>
      </section>

      <section className="about-details centered-about-details theme-black">
        <dl>
          <div><dt>Based</dt><dd>{site.location}</dd></div>
          <div><dt>Available</dt><dd>Worldwide</dd></div>
          <div><dt>Focus</dt><dd>Portrait / Campaign / Commercial / Editorial / Motion</dd></div>
          <div><dt>Est.</dt><dd>{site.established}</dd></div>
        </dl>
      </section>

      <ContactBlock />
    </>
  );
}
