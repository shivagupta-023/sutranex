"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";

function packageStops(track: HTMLDivElement) {
  const start = (track.firstElementChild as HTMLElement | null)?.offsetLeft ?? 0;
  const end = track.scrollWidth - track.clientWidth;
  return Array.from(track.children, (slide) => Math.max(0, Math.min(end, (slide as HTMLElement).offsetLeft - start)));
}

export function PackageRail({ children, count }: { children: ReactNode; count: number }) {
  const rail = useRef<HTMLDivElement>(null);
  const [page, setPage] = useState(0);

  useEffect(() => {
    const track = rail.current;
    if (!track) return;

    const updatePage = () => {
      const stops = packageStops(track);
      let nearest = 0;
      stops.forEach((stop, index) => {
        if (Math.abs(stop - track.scrollLeft) < Math.abs(stops[nearest] - track.scrollLeft)) nearest = index;
      });
      setPage(nearest);
    };

    const observer = new ResizeObserver(updatePage);
    observer.observe(track);
    track.addEventListener("scroll", updatePage, { passive: true });
    updatePage();

    return () => {
      track.removeEventListener("scroll", updatePage);
      observer.disconnect();
    };
  }, []);

  function move(direction: -1 | 1) {
    const track = rail.current;
    if (!track) return;
    const target = packageStops(track)[page + direction];
    if (target === undefined) return;
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    track.scrollTo({ left: target, behavior: reduceMotion ? "auto" : "smooth" });
  }

  return (
    <>
      <div
        ref={rail}
        id="package-rail"
        role="region"
        aria-label="Website packages"
        data-reveal-group
        className="relative -mx-(--page-gutter) grid snap-x snap-mandatory auto-cols-[min(86%,22rem)] grid-flow-col items-start gap-3 md:items-stretch overflow-x-auto overflow-y-hidden overscroll-x-contain px-(--page-gutter) py-1.5 scroll-px-(--page-gutter) [scrollbar-width:none] [&::-webkit-scrollbar]:hidden md:mx-0 md:snap-none md:auto-cols-auto md:grid-flow-row md:grid-cols-3 md:overflow-visible md:px-0 md:py-0"
      >
        {children}
      </div>
      <div className="mt-3 flex items-center justify-between md:hidden">
        <p aria-live="polite" className="font-mono text-xs text-muted">
          <span className="sr-only">Package </span>{page + 1}<span className="mx-1.5 opacity-60">/</span>{count}
        </p>
        <div className="flex gap-2">
          <button type="button" aria-label="Previous package" aria-controls="package-rail" disabled={page === 0} onClick={() => move(-1)} className="grid size-11 place-items-center rounded-full border border-white/18 bg-white/5 transition-colors hover:bg-white/12 disabled:opacity-35"><ArrowLeft aria-hidden="true" className="size-[1.1rem]" /></button>
          <button type="button" aria-label="Next package" aria-controls="package-rail" disabled={page === count - 1} onClick={() => move(1)} className="grid size-11 place-items-center rounded-full border border-white/18 bg-white/5 transition-colors hover:bg-white/12 disabled:opacity-35"><ArrowRight aria-hidden="true" className="size-[1.1rem]" /></button>
        </div>
      </div>
    </>
  );
}
