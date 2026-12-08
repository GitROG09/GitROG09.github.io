import { useEffect, useRef } from "react";
import { useLocation } from "react-router-dom";
import Lenis from "lenis";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useSpatial } from "./SpatialContext";

gsap.registerPlugin(ScrollTrigger);

export default function ScrollMotion({ reducedMotion }: { reducedMotion: boolean }) {
  const lenisRef = useRef<Lenis | null>(null);
  const { pathname, hash } = useLocation();
  const { ready, selected } = useSpatial();

  useEffect(() => {
    if (reducedMotion) return;
    const lenis = new Lenis({ anchors: true, lerp: 0.1 });
    lenisRef.current = lenis;
    lenis.on("scroll", ScrollTrigger.update);
    const tick = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(tick);
    return () => {
      gsap.ticker.remove(tick);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, [reducedMotion]);

  useEffect(() => {
    const frame = window.requestAnimationFrame(() => {
      const target = pathname === "/" && hash ? document.getElementById(hash.slice(1)) : null;
      lenisRef.current?.scrollTo(target ?? 0, { immediate: true });
      ScrollTrigger.refresh();
    });
    return () => window.cancelAnimationFrame(frame);
  }, [pathname, hash, reducedMotion]);

  useEffect(() => {
    if (reducedMotion || pathname !== "/") return;
    const context = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>(".hero-content, .work-heading, .spatial-card:not([hidden]), .portfolio-section").forEach((panel) => {
        const timeline = gsap.timeline({
          scrollTrigger: {
            trigger: panel,
            start: "top bottom",
            end: "bottom top",
            scrub: true,
            invalidateOnRefresh: true,
          },
        })
          .fromTo(panel,
            { transformPerspective: 1200, z: -180, rotationX: 5, scale: 0.9, opacity: 0.55, filter: "blur(2px)" },
            { z: 0, rotationX: 0, scale: 1, opacity: 1, filter: "blur(0px)", duration: 0.22, ease: "none" })
          .to(panel, { z: 0, scale: 1, opacity: 1, duration: 0.56, ease: "none" })
          .to(panel, { z: 110, rotationX: -3, scale: 1.16, opacity: 0.55, filter: "blur(2px)", duration: 0.22, ease: "none" });
        const heading = panel.querySelector("h1, h2, h3");
        if (heading) {
          timeline.fromTo(heading, { y: 12, z: 30 }, { y: -16, z: 45, duration: 1, ease: "none" }, 0);
        }
      });
    });
    const frame = window.requestAnimationFrame(() => ScrollTrigger.refresh());
    return () => {
      window.cancelAnimationFrame(frame);
      context.revert();
    };
  }, [pathname, reducedMotion, ready, selected]);

  useEffect(() => {
    if (reducedMotion || !window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    const reset = (element: HTMLElement) => {
      element.style.removeProperty("--pointer-x");
      element.style.removeProperty("--pointer-y");
    };
    const move = (event: PointerEvent) => {
      if (event.pointerType !== "mouse" || !(event.target instanceof Element)) return;
      const element = event.target.closest<HTMLElement>(".work-card, .button-primary");
      if (!element) return;
      const rect = element.getBoundingClientRect();
      element.style.setProperty("--pointer-x", String((event.clientX - rect.left) / rect.width - 0.5));
      element.style.setProperty("--pointer-y", String((event.clientY - rect.top) / rect.height - 0.5));
    };
    const leave = (event: PointerEvent) => {
      if (!(event.target instanceof Element)) return;
      const element = event.target.closest<HTMLElement>(".work-card, .button-primary");
      if (element && !(event.relatedTarget instanceof Node && element.contains(event.relatedTarget))) reset(element);
    };
    document.addEventListener("pointermove", move, { passive: true });
    document.addEventListener("pointerout", leave);
    return () => {
      document.removeEventListener("pointermove", move);
      document.removeEventListener("pointerout", leave);
      document.querySelectorAll<HTMLElement>(".work-card, .button-primary").forEach(reset);
    };
  }, [reducedMotion]);

  return null;
}
