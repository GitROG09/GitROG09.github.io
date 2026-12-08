import { lazy, Suspense, useEffect, useRef, useState } from "react";
import { Link, Navigate, Route, Routes, useLocation } from "react-router-dom";
import { content } from "./content";
import { HomePage } from "./pages/HomePage";

const CaseStudyPage = lazy(() => import("./pages/CaseStudyPage").then((module) => ({ default: module.CaseStudyPage })));
const StyleGuidePage = import.meta.env.DEV
  ? lazy(() => import("./pages/StyleGuidePage").then((module) => ({ default: module.StyleGuidePage })))
  : null;

type Theme = "dark" | "light";

function getInitialTheme(): Theme {
  const savedTheme = window.localStorage.getItem("portfolio-theme");
  if (savedTheme === "light" || savedTheme === "dark") {
    return savedTheme;
  }

  return window.matchMedia("(prefers-color-scheme: light)").matches ? "light" : "dark";
}

function ThemeToggle({
  theme,
  onToggle,
}: {
  theme: Theme;
  onToggle: () => void;
}) {
  return (
    <button
      className="theme-toggle"
      type="button"
      onClick={onToggle}
      aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} theme`}
      title={`Switch to ${theme === "dark" ? "light" : "dark"} theme`}
    >
      <span aria-hidden="true">{theme === "dark" ? "◐" : "◑"}</span>
      <span>{theme === "dark" ? "Dark" : "Light"}</span>
    </button>
  );
}

export function App() {
  const [theme, setTheme] = useState<Theme>(getInitialTheme);
  const mainRef = useRef<HTMLElement>(null);
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (!mainRef.current || typeof IntersectionObserver === "undefined") return;
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          entry.target.setAttribute("data-revealed", "true");
          observer.unobserve(entry.target);
        }
      }
    }, { threshold: 0.05 });
    mainRef.current.querySelectorAll("[data-reveal]").forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, [pathname]);

  useEffect(() => {
    if (hash === "#work") {
      document.getElementById("work")?.scrollIntoView({ behavior: "instant" });
    } else {
      window.scrollTo({ top: 0, behavior: "instant" });
    }
  }, [pathname, hash]);

  useEffect(() => {
    const path = pathname.replace(/\/+$/, "") || "/";
    const project = content.projects.find((item) => path === `/work/${item.slug}`);
    const title = project
      ? `${project.name} | ${content.identity.name}`
      : import.meta.env.DEV && path === "/style"
        ? `Style guide | ${content.identity.name}`
        : `${content.identity.name} — AI & Data Science`;
    const description = project?.summary ?? content.identity.roleLine;
    const url = `https://gitrog09.github.io${path === "/" ? "/" : `${path}/`}`;
    document.title = title;
    document.querySelector('link[rel="canonical"]')?.setAttribute("href", url);
    for (const selector of ['meta[name="description"]', 'meta[property="og:description"]', 'meta[name="twitter:description"]']) {
      document.querySelector(selector)?.setAttribute("content", description);
    }
    for (const selector of ['meta[property="og:title"]', 'meta[name="twitter:title"]']) {
      document.querySelector(selector)?.setAttribute("content", title);
    }
    document.querySelector('meta[property="og:url"]')?.setAttribute("content", url);
  }, [pathname]);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    document
      .querySelector('meta[name="theme-color"]')
      ?.setAttribute("content", theme === "light" ? "#F4F7FC" : "#080B14");
    window.localStorage.setItem("portfolio-theme", theme);
  }, [theme]);

  return (
    <>
      <a className="skip-link" href="#main-content">
        Skip to content
      </a>
      <div className="site-shell">
        <header className="site-header">
          <nav className="site-nav" aria-label="Main navigation">
            <Link className="wordmark" to="/" aria-label="Gitesh Patil home">
              <span className="wordmark-mark" aria-hidden="true">
                GP
              </span>
              <span>Gitesh Patil</span>
            </Link>
            <div className="nav-actions">
              {import.meta.env.DEV && (
                <Link className="nav-link" to="/style" aria-current={pathname.replace(/\/+$/, "") === "/style" ? "page" : undefined}>
                  Style guide
                </Link>
              )}
              <ThemeToggle
                theme={theme}
                onToggle={() => setTheme(theme === "dark" ? "light" : "dark")}
              />
            </div>
          </nav>
        </header>

        <main id="main-content" className="site-main" ref={mainRef} tabIndex={-1}>
          <Suspense fallback={<div className="route-loading" aria-busy="true" />}>
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/work/:slug" element={<CaseStudyPage />} />
              {StyleGuidePage && <Route path="/style" element={<StyleGuidePage />} />}
              <Route path="*" element={<Navigate to={import.meta.env.DEV ? "/style" : "/"} replace />} />
            </Routes>
          </Suspense>
        </main>

        <footer className="site-footer">
          <span>Gitesh Suryakant Patil</span>
          <span>Pune, Maharashtra, India</span>
        </footer>
      </div>
    </>
  );
}
