"use client";

import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export function Animation() {
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const motion = gsap.matchMedia();

    motion.add("(prefers-reduced-motion: no-preference)", () => {
      const heroLines = gsap.utils.toArray<HTMLElement>("[data-hero-line]");
      const heroParts = gsap.utils.toArray<HTMLElement>("[data-hero-enter]");
      const intro = document.querySelector<HTMLElement>("[data-brand-intro]");
      const waitingForIntro = !!intro && !intro.hasAttribute("data-revealing") && getComputedStyle(intro).visibility !== "hidden";
      const hero = gsap.timeline({ paused: waitingForIntro });
      if (heroLines.length) {
        hero.from(heroLines, { yPercent: 104, duration: .95, stagger: .085, ease: "power4.out" }, 0);
      }
      if (heroParts.length) {
        hero.from(heroParts, { y: 18, opacity: 0, duration: .75, stagger: .085, ease: "power3.out" }, 0);
      }
      const revealHero = () => { hero.play(); };
      if (waitingForIntro) window.addEventListener("sutranex:hero-reveal", revealHero, { once: true });

      gsap.to("#scroll-progress", {
        scaleX: 1, ease: "none",
        scrollTrigger: { start: 0, end: "max", scrub: true, invalidateOnRefresh: true },
      });

      document.querySelectorAll<HTMLElement>("[data-reveal]").forEach((element) => {
        gsap.from(element, {
          y: 32, opacity: 0, duration: .75, ease: "power3.out",
          scrollTrigger: { trigger: element, start: "top 93%", once: true },
        });
      });

      document.querySelectorAll<HTMLElement>("[data-reveal-group]").forEach((group) => {
        const items = group.querySelectorAll<HTMLElement>("[data-reveal-item]");
        if (!items.length) return;
        gsap.from(items, {
          y: 20, opacity: 0, duration: .65, stagger: .075, ease: "power3.out",
          clearProps: "opacity,transform",
          scrollTrigger: { trigger: group, start: "top 90%", once: true },
        });
      });

      const processLine = document.querySelector("[data-process-line]");
      if (processLine) {
        gsap.fromTo(processLine, { scaleX: 0 }, {
          scaleX: 1, ease: "none",
          scrollTrigger: { trigger: "#process", start: "top 75%", end: "center 50%", scrub: true },
        });
      }

      return () => window.removeEventListener("sutranex:hero-reveal", revealHero);
    });

    motion.add("(min-width: 1024px) and (pointer: fine) and (prefers-reduced-motion: no-preference)", () => {
      const cleanup = Array.from(document.querySelectorAll<HTMLElement>("[data-magnetic]"), (element) => {
        const x = gsap.quickTo(element, "x", { duration: .35 });
        const y = gsap.quickTo(element, "y", { duration: .35 });
        const move = (event: PointerEvent) => {
          const box = element.getBoundingClientRect();
          x((event.clientX - box.left - box.width / 2) * .17);
          y((event.clientY - box.top - box.height / 2) * .22);
        };
        const reset = () => { x(0); y(0); };
        element.addEventListener("pointermove", move);
        element.addEventListener("pointerleave", reset);
        return () => {
          element.removeEventListener("pointermove", move);
          element.removeEventListener("pointerleave", reset);
        };
      });
      const moveSpotlight = (event: PointerEvent) => {
        const card = event.target instanceof Element ? event.target.closest<HTMLElement>("[data-service-spotlight]") : null;
        if (!card) return;
        const bounds = card.getBoundingClientRect();
        card.style.setProperty("--spotlight-x", `${event.clientX - bounds.left}px`);
        card.style.setProperty("--spotlight-y", `${event.clientY - bounds.top}px`);
      };
      document.addEventListener("pointermove", moveSpotlight, { passive: true });
      return () => {
        cleanup.forEach((remove) => remove());
        document.removeEventListener("pointermove", moveSpotlight);
      };
    });

    return () => motion.revert();
  }, []);

  return null;
}
