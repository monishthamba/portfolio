import { useEffect, useState } from "react";
import { Footer } from "./components/Footer";
import { Header } from "./components/Header";
import { projects } from "./data/projects";
import { site } from "./data/site";
import { About } from "./pages/About";
import { Contact } from "./pages/Contact";
import { Home } from "./pages/Home";
import { NotFound } from "./pages/NotFound";
import { ProjectPage } from "./pages/Project";
import { Work } from "./pages/Work";

function getRoute() {
  const hash = window.location.hash.replace(/^#/, "").split("?")[0];
  return hash || "/";
}

function App() {
  const [route, setRoute] = useState(getRoute);

  useEffect(() => {
    const onHashChange = () => setRoute(getRoute());
    window.addEventListener("hashchange", onHashChange);
    return () => window.removeEventListener("hashchange", onHashChange);
  }, []);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });

    const project = route.startsWith("/work/") ? projects.find((item) => item.slug === route.slice(6)) : undefined;
    const pageTitle = project
      ? `${project.title} — ${site.name}`
      : route === "/work"
        ? `Work — ${site.name}`
        : route === "/about"
          ? `About — ${site.name}`
          : route === "/contact"
            ? `Contact — ${site.name}`
            : route === "/"
              ? `${site.name} — ${site.role}`
              : `Frame Not Found — ${site.name}`;

    document.title = pageTitle;
    const description = document.querySelector<HTMLMetaElement>('meta[name="description"]');
    if (description) description.content = project?.description || site.description;
  }, [route]);

  let content;
  if (route === "/") content = <Home />;
  else if (route === "/work") content = <Work />;
  else if (route === "/about") content = <About />;
  else if (route === "/contact") content = <Contact />;
  else if (route.startsWith("/work/")) {
    const project = projects.find((item) => item.slug === route.slice(6));
    content = project ? <ProjectPage project={project} /> : <NotFound />;
  } else content = <NotFound />;

  return (
    <>
      <a className="skip-link" href="#main-content">Skip to content</a>
      <Header route={route} />
      <main id="main-content">{content}</main>
      <Footer />
    </>
  );
}

export default App;
