"use client";

import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export function Animation() {
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const motion = gsap.matchMedia();

    motion.add("(prefers-reduced-motion: no-preference)", () => {
      const intro = document.querySelector<HTMLElement>("[data-brand-intro]");
      const waitingForIntro = !!intro && !intro.hasAttribute("data-revealing") && getComputedStyle(intro).visibility !== "hidden";
      const hero = gsap.timeline({ paused: waitingForIntro })
        .from("[data-hero-line]", { yPercent: 104, duration: .95, stagger: .085, ease: "power4.out" }, 0)
        .from("[data-hero-enter]", { y: 16, opacity: 0, duration: .8, stagger: .12, ease: "power2.out" }, 0);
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

      gsap.fromTo("[data-process-line]", { scaleX: 0 }, {
        scaleX: 1, ease: "none",
        scrollTrigger: { trigger: "#process", start: "top 75%", end: "center 50%", scrub: true },
      });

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
      return () => cleanup.forEach((remove) => remove());
    });

    return () => motion.revert();
  }, []);

  return null;
}
