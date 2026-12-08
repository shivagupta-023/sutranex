"use client";

import { useEffect, useRef } from "react";

export function HeroKnot() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;

    let cancelled = false;
    let dispose: (() => void) | undefined;

    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let loading = false;

    const start = async () => {
      if (motion.matches || loading || dispose) return;
      loading = true;
      try {
        const { mountHeroKnot } = await import("@/lib/hero-knot");
        if (!cancelled && !motion.matches) dispose = mountHeroKnot(canvas, motion);
      } catch {
        // The hero poster stays visible if WebGL cannot be initialized.
      } finally {
        loading = false;
      }
    };

    void start();
    motion.addEventListener("change", start);
    return () => {
      cancelled = true;
      motion.removeEventListener("change", start);
      dispose?.();
    };
  }, []);

  return <canvas ref={ref} aria-hidden="true" className="peer absolute inset-0 z-10 size-full opacity-0 transition-opacity duration-300 data-[ready=true]:opacity-100" />;
}
