"use client";

import { useEffect, useRef, type ReactNode } from "react";

const EASE = "cubic-bezier(.65, 0, .35, 1)";
const DURATION = 420;

/** Animates the <details> inside it open and closed instead of snapping. */
export function FaqGroup({ children, className }: { children: ReactNode; className?: string }) {
  const group = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = group.current;
    if (!root) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    const running = new WeakMap<HTMLDetailsElement, Animation>();

    const animate = (details: HTMLDetailsElement, open: boolean) => {
      const summary = details.querySelector("summary");
      if (!summary) return;
      running.get(details)?.cancel();
      details.dataset.target = open ? "open" : "closed";
      const start = `${details.offsetHeight}px`;
      if (open) details.open = true;
      const end = `${open ? details.scrollHeight : summary.offsetHeight}px`;
      details.style.overflow = "hidden";

      const body = details.querySelector<HTMLElement>("[data-faq-answer]");
      if (open && body) {
        body.animate(
          [{ opacity: 0, transform: "translateY(-8px)" }, { opacity: 1, transform: "none" }],
          { duration: DURATION, delay: 80, easing: EASE, fill: "backwards" },
        );
      }

      const motion = details.animate({ height: [start, end] }, { duration: DURATION, easing: EASE });
      running.set(details, motion);
      motion.onfinish = () => {
        running.delete(details);
        if (!open) details.open = false;
        details.style.overflow = "";
      };
      motion.oncancel = () => running.delete(details);
    };

    const onClick = (event: MouseEvent) => {
      const summary = event.target instanceof Element ? event.target.closest("summary") : null;
      const details = summary?.parentElement;
      if (!summary || !(details instanceof HTMLDetailsElement) || !root.contains(details) || reduce.matches) return;
      event.preventDefault();

      // Where the item is heading (it may be mid-animation), so a second click reverses it.
      const opening = (details.dataset.target ?? (details.open ? "open" : "closed")) === "closed";
      if (opening) {
        // Keep only one answer open, closing the others smoothly too.
        root.querySelectorAll("details[open]").forEach((other) => {
          if (other !== details && other instanceof HTMLDetailsElement && other.dataset.target !== "closed") animate(other, false);
        });
      }
      animate(details, opening);
    };

    root.addEventListener("click", onClick);
    return () => root.removeEventListener("click", onClick);
  }, []);

  return <div ref={group} className={className}>{children}</div>;
}
