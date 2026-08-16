import { useState } from "react";
import { site } from "../data/site";

export function ContactBlock() {
  const [copied, setCopied] = useState(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(site.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      window.location.href = `mailto:${site.email}`;
    }
  };

  return (
    <section className="contact-block centered-contact theme-forest" id="contact">
      <p className="micro">Available for commissions</p>
      <h2 className="contact-title">
        Let&apos;s talk.
      </h2>
      <div className="contact-actions">
        <a className="contact-email" href={`mailto:${site.email}`}>{site.email}</a>
        <button type="button" className="copy-email" onClick={copyEmail} aria-live="polite">
          {copied ? "Email copied" : "Copy email"}
        </button>
        <a className="text-link contact-instagram" href={site.social.instagram} target="_blank" rel="noreferrer">Instagram ↗</a>
      </div>
    </section>
  );
}
