"use client";

import { useEffect, useRef, type MouseEvent, type ReactNode } from "react";

export function ServiceDisclosure({
  id,
  className,
  summary,
  children,
}: {
  id: string;
  className: string;
  summary: ReactNode;
  children: ReactNode;
}) {
  const details = useRef<HTMLDetailsElement>(null);
  const panel = useRef<HTMLDivElement>(null);
  const animation = useRef<Animation | null>(null);
  const targetOpen = useRef(false);

  useEffect(() => () => animation.current?.cancel(), []);

  function toggle(event: MouseEvent<HTMLElement>) {
    const element = details.current;
    const content = panel.current;
    if (!element || !content || typeof content.animate !== "function") return;

    event.preventDefault();
    const expand = animation.current ? !targetOpen.current : !element.open;
    const from = element.open ? content.getBoundingClientRect().height : 0;
    animation.current?.cancel();
    targetOpen.current = expand;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      animation.current = null;
      content.inert = false;
      element.open = expand;
      return;
    }

    element.open = true;
    content.inert = !expand;
    const to = expand ? content.scrollHeight : 0;
    const transition = content.animate(
      [{ height: `${from}px` }, { height: `${to}px` }],
      { duration: 280, easing: "cubic-bezier(.22,.65,.3,1)", fill: "both" },
    );
    animation.current = transition;

    transition.onfinish = () => {
      if (animation.current !== transition) return;
      element.open = expand;
      content.inert = false;
      animation.current = null;
      transition.cancel();
    };
  }

  return (
    <details ref={details} id={id} className={className}>
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top_right,#6a50f444,transparent_65%)] opacity-0 transition-opacity duration-500 group-hover:opacity-100 group-open:opacity-100" />
      <summary onClick={toggle} className="flex cursor-pointer list-none flex-col items-start gap-3 p-6 focus-visible:outline-offset-[-4px] md:p-8 [&::-webkit-details-marker]:hidden">
        {summary}
      </summary>
      <div ref={panel} className="overflow-hidden">
        {children}
      </div>
    </details>
  );
}
