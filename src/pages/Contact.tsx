import { ContactBlock } from "../components/ContactBlock";
import { site } from "../data/site";

export function Contact() {
  return (
    <div className="contact-page theme-forest">
      <ContactBlock />
      <div className="contact-page-details centered-contact-details">
        <div><span className="micro">Email</span><a href={`mailto:${site.email}`}>{site.email}</a></div>
        <div><span className="micro">Instagram</span><a href={site.social.instagram} target="_blank" rel="noreferrer">@monishthamba ↗</a></div>
        <div><span className="micro">Based</span><p>{site.location}<br />{site.availability}</p></div>
      </div>
    </div>
  );
}
