"use client";

import { Children, useEffect, useRef, useState, type KeyboardEvent, type ReactNode } from "react";

type Tab = { id: string; title: string; count: number; accent: string };

export function ServiceTabs({ tabs, children }: { tabs: readonly Tab[]; children: ReactNode }) {
  const [active, setActive] = useState(0);
  const buttons = useRef<(HTMLButtonElement | null)[]>([]);
  const panels = Children.toArray(children);

  // Open the tab that holds the linked group or service (e.g. #services-video, #seo).
  useEffect(() => {
    const sync = () => {
      const hash = decodeURIComponent(location.hash.slice(1));
      if (!hash) return;
      const group = tabs.findIndex(({ id }) => `services-${id}` === hash);
      if (group >= 0) return setActive(group);
      const panel = document.getElementById(hash)?.closest<HTMLElement>("[data-service-panel]");
      if (!panel) return;
      setActive(Number(panel.dataset.servicePanel));
      requestAnimationFrame(() => document.getElementById(hash)?.scrollIntoView({ block: "center" }));
    };
    sync();
    addEventListener("hashchange", sync);
    return () => removeEventListener("hashchange", sync);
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
      <div role="tablist" aria-label="Service categories" className="-mx-(--page-gutter) mb-5 flex gap-2 overflow-x-auto px-(--page-gutter) pb-1 [scrollbar-width:none] md:mx-0 md:mb-8 md:px-0 lg:grid lg:grid-cols-4 lg:gap-2 lg:rounded-2xl lg:border lg:border-white/10 lg:bg-white/[.03] lg:p-1.5 [&::-webkit-scrollbar]:hidden">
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
            className={`${tab.accent} group flex min-h-11 shrink-0 items-center justify-between gap-3 rounded-full border border-white/12 px-4 text-sm font-medium whitespace-nowrap text-muted transition-colors hover:text-white focus-visible:outline-offset-[-3px] aria-selected:border-[var(--service-accent)]/50 aria-selected:bg-[var(--service-accent)]/10 aria-selected:text-white lg:min-h-14 lg:rounded-xl lg:border-transparent lg:px-5 lg:text-base`}
          >
            <span className="flex items-center gap-2.5">
              <span aria-hidden="true" className="size-1.5 rounded-full bg-[var(--service-accent)] opacity-50 group-aria-selected:opacity-100" />
              {tab.title}
            </span>
            <span className="font-mono text-[.7rem] text-muted group-aria-selected:text-[var(--service-accent)]">{String(tab.count).padStart(2, "0")}</span>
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
