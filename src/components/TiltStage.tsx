"use client";

import { useEffect, useRef, type ReactNode } from "react";

/** Tilts its children in 3D toward the pointer (fine pointers only, respects reduced motion). */
export function TiltStage({ children, className = "", strength = 10 }: { children: ReactNode; className?: string; strength?: number }) {
  const stage = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = stage.current;
    if (!element) return;
    const allowed = window.matchMedia("(pointer: fine) and (prefers-reduced-motion: no-preference)");
    if (!allowed.matches) return;

    const state = { x: 0, y: 0, tx: 0, ty: 0 };
    let frame = 0;
    const render = () => {
      state.x += (state.tx - state.x) * 0.08;
      state.y += (state.ty - state.y) * 0.08;
      element.style.setProperty("--tilt-x", `${(-state.y * strength).toFixed(2)}deg`);
      element.style.setProperty("--tilt-y", `${(state.x * strength).toFixed(2)}deg`);
      frame = Math.abs(state.tx - state.x) + Math.abs(state.ty - state.y) > 0.001 ? requestAnimationFrame(render) : 0;
    };
    const move = (event: PointerEvent) => {
      const box = element.getBoundingClientRect();
      if (box.bottom < 0 || box.top > innerHeight) return;
      state.tx = Math.max(-1, Math.min(1, (event.clientX - (box.left + box.width / 2)) / (box.width * 0.75)));
      state.ty = Math.max(-1, Math.min(1, (event.clientY - (box.top + box.height / 2)) / (box.height * 0.75)));
      if (!frame) frame = requestAnimationFrame(render);
    };
    const reset = () => {
      state.tx = 0;
      state.ty = 0;
      if (!frame) frame = requestAnimationFrame(render);
    };
    window.addEventListener("pointermove", move, { passive: true });
    document.documentElement.addEventListener("pointerleave", reset);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("pointermove", move);
      document.documentElement.removeEventListener("pointerleave", reset);
    };
  }, [strength]);

  return (
    <div
      ref={stage}
      className={`[transform-style:preserve-3d] [transform:rotateX(var(--tilt-x,0deg))_rotateY(var(--tilt-y,0deg))] ${className}`}
    >
      {children}
    </div>
  );
}
