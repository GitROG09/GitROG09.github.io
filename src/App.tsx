import { Component, lazy, Suspense, useEffect, useRef, useState, type ReactNode } from "react";
import { Link, Navigate, Route, Routes, useLocation } from "react-router-dom";
import { content } from "./content";
import { HomePage } from "./pages/HomePage";

const CaseStudyPage = lazy(() => import("./pages/CaseStudyPage").then((module) => ({ default: module.CaseStudyPage })));
const Scene3D = lazy(() => import("./components/Scene3D"));
const ScrollMotion = lazy(() => import("./components/ScrollMotion"));
const StyleGuidePage = import.meta.env.DEV
  ? lazy(() => import("./pages/StyleGuidePage").then((module) => ({ default: module.StyleGuidePage })))
  : null;

type Theme = "dark" | "light";
class EnhancementBoundary extends Component<{ children: ReactNode }, { failed: boolean }> {
  state = { failed: false };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  componentDidCatch(error: Error) {
    console.warn("A visual enhancement could not be loaded; the portfolio remains available.", error);
  }

  render() {
    return this.state.failed ? null : this.props.children;
  }
}

const navigation = [
  ["work", "Projects"],
  ["experience", "Experience"],
  ["about", "About"],
  ["skills", "Skills"],
  ["achievements", "Achievements"],
  ["education", "Education"],
  ["contact", "Contact"],
] as const;

function getInitialTheme(): Theme {
  try {
    const savedTheme = window.localStorage.getItem("portfolio-theme");
    if (savedTheme === "light" || savedTheme === "dark") return savedTheme;
  } catch (error) {
    console.warn("Theme preference could not be read from storage.", error);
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
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("");
  const [reducedMotion, setReducedMotion] = useState(() => window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  const mainRef = useRef<HTMLElement>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const { pathname, hash } = useLocation();

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReducedMotion(media.matches);
    media.addEventListener("change", update);
    return () => media.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    if (!mainRef.current || typeof IntersectionObserver === "undefined") return;
    const main = mainRef.current;
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          entry.target.setAttribute("data-revealed", "true");
          observer.unobserve(entry.target);
        }
      }
    }, { threshold: 0.05 });
    const depthObserver = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          entry.target.setAttribute("data-depth-visible", "");
          depthObserver.unobserve(entry.target);
        }
      }
    });
    const reveals = new WeakSet<Element>();
    const sections = new WeakSet<Element>();
    const observeContent = () => {
      main.querySelectorAll("[data-reveal]").forEach((element) => {
        if (!reveals.has(element)) {
          reveals.add(element);
          observer.observe(element);
        }
      });
      main.querySelectorAll(".selected-work, .portfolio-section, .case-section").forEach((element) => {
        if (!sections.has(element)) {
          sections.add(element);
          depthObserver.observe(element);
        }
      });
    };
    observeContent();
    const mutations = new MutationObserver(observeContent);
    mutations.observe(main, { childList: true, subtree: true });
    return () => {
      mutations.disconnect();
      observer.disconnect();
      depthObserver.disconnect();
    };
  }, [pathname]);

  useEffect(() => {
    if (pathname === "/" && hash) {
      document.getElementById(hash.slice(1))?.scrollIntoView();
    } else {
      window.scrollTo({ top: 0, behavior: "instant" });
    }
  }, [pathname, hash]);

  useEffect(() => {
    if (pathname !== "/") return;
    const updateActiveSection = () => {
      let active = "";
      for (const [id] of navigation) {
        const section = document.getElementById(id);
        if (section && section.getBoundingClientRect().top <= 130) active = id;
      }
      if (window.scrollY > 0 && window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2) {
        active = "contact";
      }
      setActiveSection(active);
    };
    updateActiveSection();
    window.addEventListener("scroll", updateActiveSection, { passive: true });
    return () => window.removeEventListener("scroll", updateActiveSection);
  }, [pathname]);

  useEffect(() => {
    const path = pathname.replace(/\/+$/, "") || "/";
    const project = content.projects.find((item) => path === `/work/${item.slug}`);
    const title = project
      ? `${project.name} | ${content.identity.name}`
      : import.meta.env.DEV && path === "/style"
        ? `Style guide | ${content.identity.name}`
        : `${content.identity.name} | Applied AI & Data Science`;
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
      ?.setAttribute("content", theme === "light" ? "#F3F6FC" : "#070B16");
    try {
      window.localStorage.setItem("portfolio-theme", theme);
    } catch (error) {
      console.warn("Theme preference could not be saved to storage.", error);
    }
  }, [theme]);

  return (
    <>
      <EnhancementBoundary>
        <Suspense fallback={null}>
          <Scene3D theme={theme} reducedMotion={reducedMotion} pathname={pathname} />
        </Suspense>
      </EnhancementBoundary>
      <EnhancementBoundary>
        <Suspense fallback={null}>
          <ScrollMotion reducedMotion={reducedMotion} />
        </Suspense>
      </EnhancementBoundary>
      <a className="skip-link" href="#main-content">
        Skip to content
      </a>
      <div className="site-shell">
        <header className="site-header">
          <nav className="site-nav" aria-label="Main navigation" onKeyDown={(event) => {
            if (event.key === "Escape" && menuOpen) {
              setMenuOpen(false);
              menuButtonRef.current?.focus();
            }
          }}>
            <Link className="wordmark" to="/" aria-label="Gitesh Patil home" onClick={() => setMenuOpen(false)}>
              <span className="wordmark-mark" aria-hidden="true">
                GP
              </span>
              <span>Gitesh Patil</span>
            </Link>
            <div className={`nav-section-links${menuOpen ? " is-open" : ""}`} id="section-navigation">
              {navigation.map(([id, label]) => (
                <Link
                  className="nav-link"
                  key={id}
                  to={`/#${id}`}
                  aria-current={pathname === "/" && activeSection === id ? "location" : undefined}
                  onClick={() => {
                    setMenuOpen(false);
                    if (pathname === "/") document.getElementById(id)?.scrollIntoView();
                  }}
                >
                  {label}
                </Link>
              ))}
            </div>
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
              <button
                ref={menuButtonRef}
                className="nav-menu-button"
                type="button"
                aria-controls="section-navigation"
                aria-expanded={menuOpen}
                onClick={() => setMenuOpen(!menuOpen)}
              >
                {menuOpen ? "Close" : "Menu"}
              </button>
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
