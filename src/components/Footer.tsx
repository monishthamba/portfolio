import { site } from "../data/site";
import { routeHref } from "../lib/assets";

export function Footer() {
  return (
    <footer className="site-footer theme-forest">
      <div className="footer-top centered-footer-top">
        <p className="micro footer-role">{site.role}</p>
        <p className="micro footer-location">{site.location} / Worldwide</p>
        <div className="footer-links">
          <a className="text-link" href={site.social.instagram} target="_blank" rel="noreferrer">Instagram</a>
          <a className="text-link" href={`mailto:${site.email}`}>Email</a>
        </div>
      </div>
      <a className="footer-name" href={routeHref("/")} aria-label="Return to index">
        Monish Thamba
      </a>
      <div className="footer-bottom">
        <span>© {new Date().getFullYear()}</span>
        <span>All images and films © Monish Thamba</span>
        <a href="#main-content">Back to top ↑</a>
      </div>
    </footer>
  );
}
