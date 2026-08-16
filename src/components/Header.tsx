import { useEffect, useRef, useState } from "react";
import { routeHref } from "../lib/assets";
import { site } from "../data/site";

interface HeaderProps {
  route: string;
}

const navItems = [
  ["Index", "/"],
  ["Work", "/work"],
  ["About", "/about"],
  ["Contact", "/contact"],
] as const;

export function Header({ route }: HeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [hidden, setHidden] = useState(false);
  const lastScroll = useRef(0);

  useEffect(() => setMenuOpen(false), [route]);

  useEffect(() => {
    const onScroll = () => {
      const current = window.scrollY;
      setHidden(current > 100 && current > lastScroll.current + 6);
      if (current < lastScroll.current - 6) setHidden(false);
      lastScroll.current = current;
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.classList.toggle("menu-is-open", menuOpen);
    return () => document.body.classList.remove("menu-is-open");
  }, [menuOpen]);

  return (
    <header className={`site-header ${hidden ? "is-hidden" : ""} ${menuOpen ? "menu-open" : ""}`}>
      <a className="brand-mark" href={routeHref("/")} aria-label={`${site.name}, home`}>
        {site.shortName}
      </a>

      <nav className="desktop-nav" aria-label="Primary navigation">
        {navItems.map(([label, path]) => (
          <a key={path} href={routeHref(path)} aria-current={route === path || (path === "/work" && route.startsWith("/work/")) ? "page" : undefined}>
            {label}
          </a>
        ))}
      </nav>

      <button
        className="menu-toggle"
        type="button"
        aria-label={menuOpen ? "Close menu" : "Open menu"}
        aria-expanded={menuOpen}
        aria-controls="mobile-navigation"
        onClick={() => setMenuOpen((open) => !open)}
      >
        <span>{menuOpen ? "Close" : "Menu"}</span>
      </button>

      <nav id="mobile-navigation" className="mobile-nav" aria-label="Mobile navigation" aria-hidden={!menuOpen}>
        {navItems.map(([label, path], index) => (
          <a key={path} href={routeHref(path)} tabIndex={menuOpen ? 0 : -1}>
            <span>0{index + 1}</span>
            {label}
          </a>
        ))}
      </nav>
    </header>
  );
}
