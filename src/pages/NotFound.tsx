import { routeHref } from "../lib/assets";

export function NotFound() {
  return (
    <section className="not-found theme-forest">
      <p className="not-found-code">404</p>
      <h1>Frame<br />not found.</h1>
      <a className="text-link" href={routeHref("/")}>Return to index ↗</a>
    </section>
  );
}
