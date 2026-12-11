"use client";

import { Children, useEffect, useLayoutEffect, useRef, useState, type KeyboardEvent, type ReactNode } from "react";

type Tab = { id: string; title: string; count: number; accent: string };

export function ServiceTabs({ tabs, children }: { tabs: readonly Tab[]; children: ReactNode }) {
  const [active, setActive] = useState(0);
  const buttons = useRef<(HTMLButtonElement | null)[]>([]);
  const list = useRef<HTMLDivElement>(null);
  const indicator = useRef<HTMLSpanElement>(null);
  const placed = useRef(false);
  const panels = Children.toArray(children);

  // Slide the highlight from the previous tab to the selected one.
  useLayoutEffect(() => {
    const track = list.current;
    const mark = indicator.current;
    if (!track || !mark) return;
    const place = (animate: boolean) => {
      const button = buttons.current[active];
      if (!button) return;
      mark.style.transition = animate ? "" : "none";
      mark.style.width = `${button.offsetWidth}px`;
      mark.style.height = `${button.offsetHeight}px`;
      mark.style.transform = `translate(${button.offsetLeft}px, ${button.offsetTop}px)`;
      mark.style.opacity = "1";
    };
    place(placed.current);
    placed.current = true;
    const button = buttons.current[active];
    if (button && track.scrollWidth > track.clientWidth) {
      const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
      track.scrollTo({ left: button.offsetLeft - (track.clientWidth - button.offsetWidth) / 2, behavior: reduce ? "auto" : "smooth" });
    }
    // ResizeObserver reports once on observe; only later reports are real resizes.
    let observed = false;
    const resize = new ResizeObserver(() => {
      if (observed) place(false);
      observed = true;
    });
    resize.observe(track);
    return () => resize.disconnect();
  }, [active]);

  // Open the tab that holds the linked group or service (e.g. #services-video, #seo).
  useEffect(() => {
    const open = (raw: string) => {
      const hash = decodeURIComponent(raw.replace(/^#/, ""));
      if (!hash) return;
      const group = tabs.findIndex(({ id }) => `services-${id}` === hash);
      if (group >= 0) return setActive(group);
      const panel = document.getElementById(hash)?.closest<HTMLElement>("[data-service-panel]");
      if (!panel) return;
      setActive(Number(panel.dataset.servicePanel));
      requestAnimationFrame(() => document.getElementById(hash)?.scrollIntoView({ block: "center" }));
    };
    const sync = () => open(location.hash);
    // Next.js links change the hash with pushState, which fires no hashchange, so also watch link clicks.
    const onClick = (event: MouseEvent) => {
      const link = event.target instanceof Element ? event.target.closest<HTMLAnchorElement>("a[href*='#']") : null;
      if (!link) return;
      const url = new URL(link.href, location.href);
      if (url.pathname === location.pathname) open(url.hash);
    };
    sync();
    addEventListener("hashchange", sync);
    document.addEventListener("click", onClick, true);
    return () => {
      removeEventListener("hashchange", sync);
      document.removeEventListener("click", onClick, true);
    };
  }, [tabs]);

  function onKey(event: KeyboardEvent<HTMLButtonElement>) {
    const step = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[event.key];
    const target = event.key === "Home" ? 0 : event.key === "End" ? tabs.length - 1 : step === undefined ? -1 : (active + step + tabs.length) % tabs.length;
    if (target < 0) return;
    event.preventDefault();
    setActive(target);
    buttons.current[target]?.focus();
  }

  return (
    <div data-reveal>
      <div ref={list} role="tablist" aria-label="Service categories" className="relative isolate -mx-(--page-gutter) mb-5 flex gap-2 overflow-x-auto px-(--page-gutter) pb-1 [scrollbar-width:none] md:mx-0 md:mb-8 md:px-0 lg:grid lg:grid-cols-4 lg:gap-2 lg:rounded-2xl lg:border lg:border-white/10 lg:bg-white/[.03] lg:p-1.5 [&::-webkit-scrollbar]:hidden">
        <span
          ref={indicator}
          aria-hidden="true"
          className={`${tabs[active]?.accent ?? ""} pointer-events-none absolute top-0 left-0 -z-10 rounded-full border border-[var(--service-accent)]/50 bg-[var(--service-accent)]/12 opacity-0 shadow-[0_0_24px_-6px_var(--service-accent)] transition-[transform,width,height,border-color,background-color,box-shadow] duration-500 ease-[cubic-bezier(.65,0,.35,1)] motion-reduce:transition-none lg:rounded-xl`}
        />
        {tabs.map((tab, index) => (
          <button
            key={tab.id}
            ref={(element) => { buttons.current[index] = element; }}
            id={`services-${tab.id}`}
            type="button"
            role="tab"
            aria-selected={active === index}
            aria-controls={`services-${tab.id}-panel`}
            tabIndex={active === index ? 0 : -1}
            onClick={() => setActive(index)}
            onKeyDown={onKey}
            className={`${tab.accent} group flex min-h-11 shrink-0 items-center justify-between gap-3 rounded-full border border-white/12 px-4 text-sm font-medium whitespace-nowrap text-muted transition-colors duration-300 hover:text-white focus-visible:outline-offset-[-3px] aria-selected:border-transparent aria-selected:text-white lg:min-h-14 lg:rounded-xl lg:border-transparent lg:px-5 lg:text-base`}
          >
            <span className="flex items-center gap-2.5">
              <span aria-hidden="true" className="size-1.5 rounded-full bg-[var(--service-accent)] opacity-50 transition-[opacity,transform] duration-300 group-aria-selected:scale-125 group-aria-selected:opacity-100" />
              {tab.title}
            </span>
            <span className="font-mono text-[.7rem] text-muted transition-colors duration-300 group-aria-selected:text-[var(--service-accent)]">{String(tab.count).padStart(2, "0")}</span>
          </button>
        ))}
      </div>
      {panels.map((panel, index) => (
        <div
          key={tabs[index]?.id ?? index}
          id={`services-${tabs[index]?.id}-panel`}
          role="tabpanel"
          aria-labelledby={`services-${tabs[index]?.id}`}
          data-service-panel={index}
          hidden={active !== index}
          className="animate-[panel-in_.45s_ease-out] motion-reduce:animate-none"
        >
          {panel}
        </div>
      ))}
    </div>
  );
}
