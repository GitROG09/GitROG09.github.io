import { useEffect, useRef } from "react";
import { useLocation } from "react-router-dom";
import Lenis from "lenis";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function ScrollMotion({ reducedMotion }: { reducedMotion: boolean }) {
  const lenisRef = useRef<Lenis | null>(null);
  const { pathname, hash } = useLocation();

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
