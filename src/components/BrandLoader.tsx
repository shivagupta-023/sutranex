"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";

const logoStrokes = [
  { path: "M9 42V16c0 5.5 5.7 7 15 8s15 2.5 15 8c0 6-5 10-13 10h-7", timing: "[--stroke-start:0] [--stroke-length:1120]" },
  { path: "M9 16C9 10.4 13.9 6 20.5 6", timing: "[--stroke-start:328] [--stroke-length:205]" },
  { path: "M39 32V12", timing: "[--stroke-start:800] [--stroke-length:250]" },
];

export function BrandLoader() {
  const pathname = usePathname();
  const [showIntro, setShowIntro] = useState(() => pathname === "/");
  const overlay = useRef<HTMLDivElement>(null);
  const pageReady = useRef(false);

  useEffect(() => {
    const element = overlay.current;
    if (!element || getComputedStyle(element).visibility === "hidden") return;

    const markReady = () => { pageReady.current = true; };
    if (document.readyState === "complete") markReady();
    else window.addEventListener("load", markReady, { once: true });

    // The markup still has a timed exit if it loads without JavaScript.
    element.dataset.phase = "drawing";
    return () => window.removeEventListener("load", markReady);
  }, []);

  if (!showIntro) return null;

  return (
    <div
      ref={overlay}
      data-brand-intro=""
      aria-hidden="true"
      onAnimationStart={(event) => {
        if (event.target !== event.currentTarget || event.animationName !== "brand-backdrop-out") return;
        event.currentTarget.dataset.revealing = "";
        window.dispatchEvent(new Event("sutranex:hero-reveal"));
      }}
      onAnimationEnd={(event) => {
        if (event.target === event.currentTarget) setShowIntro(false);
      }}
      className="pointer-events-none fixed inset-0 z-[60] grid place-items-center overflow-hidden bg-ink motion-reduce:hidden"
    >
      <div className="brand-lockup flex flex-col items-center gap-4">
        <svg
          viewBox="0 0 48 48"
          fill="none"
          stroke="currentColor"
          strokeWidth="4.25"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="size-[clamp(4rem,13vw,6rem)] text-acid"
        >
          <g data-brand-guide="" opacity=".3" className="text-muted">
            {logoStrokes.map(({ path }) => <path key={path} d={path} />)}
          </g>
          <g
            data-brand-trace=""
            onAnimationIteration={(event) => {
              const element = overlay.current;
              if (event.elapsedTime >= 3 && pageReady.current && element?.dataset.phase === "drawing") {
                element.dataset.phase = "exit";
              }
            }}
          >
            {logoStrokes.map(({ path, timing }) => (
              <path key={path} d={path} pathLength="1" className={timing} />
            ))}
            <path
              data-brand-tip=""
              d={logoStrokes[0].path}
              pathLength="1"
              stroke="#f5ffc7"
              strokeWidth="2.5"
            />
          </g>
        </svg>
        <span className="animate-[brand-name_560ms_cubic-bezier(.22,1,.36,1)_600ms_both] text-2xl font-semibold tracking-[-.06em]">
          SutraNex<span className="text-acid">.</span>
        </span>
      </div>
    </div>
  );
}
