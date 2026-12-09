"use client";

import Link from "next/link";
import { useEffect, useRef, useState, type MouseEvent } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { navigation } from "@/data/site";
import { Action, Wordmark } from "./ui";

function openInquiry(event: MouseEvent<HTMLAnchorElement>) {
  if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
  if (!window.dispatchEvent(new Event("sutranex:open-inquiry", { cancelable: true }))) {
    event.preventDefault();
  }
}

export function Navbar({ home = true }: { home?: boolean }) {
  const [active, setActive] = useState(home ? "home" : "");
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const sections = home ? navigation.map(([, id]) => document.getElementById(id)) : [];
    let frame = 0;
    const update = () => {
      let current = home ? "home" : "";
      for (const section of sections) {
        if (section && section.getBoundingClientRect().top <= innerHeight * .45) current = section.id;
      }
      setActive(current);
      setScrolled(scrollY > 24);
    };
    const schedule = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(update);
    };
    update();
    addEventListener("scroll", schedule, { passive: true });
    addEventListener("resize", schedule);
    return () => {
      removeEventListener("scroll", schedule);
      removeEventListener("resize", schedule);
      cancelAnimationFrame(frame);
    };
  }, [home]);

  const sectionHref = (id: string) => `${home ? "" : "/"}#${id}`;
  const SectionLink = home ? "a" : Link;
  const sectionLinkProps = home ? {} : { prefetch: false };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 border-b backdrop-blur-xl transition-colors ${open ? "border-white/12 bg-ink/98" : scrolled ? "border-white/12 bg-ink/95" : "border-white/10 bg-ink/90 lg:bg-ink/40 lg:backdrop-blur-none"}`}
      onKeyDown={(event) => {
        if (event.key === "Escape" && open) {
          setOpen(false);
          toggle.current?.focus();
        }
      }}
    >
      <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:z-10 focus:bg-acid focus:p-3 focus:text-ink">Skip to content</a>
      <div className="shell flex h-(--header-height) items-center justify-between gap-2 lg:grid lg:grid-cols-[1fr_auto_1fr]">
        <div onClick={() => setOpen(false)} className="max-[359px]:[&_a]:gap-1.5 max-[359px]:[&_img]:size-7">
          <Wordmark href={sectionHref("home")} />
        </div>
        <nav aria-label="Main navigation" className="hidden items-center gap-3.5 lg:flex xl:gap-5 2xl:gap-6">
          {navigation.map(([label, id]) => (
            <SectionLink key={id} href={sectionHref(id)} {...sectionLinkProps} aria-current={active === id ? "location" : undefined} className="group relative py-4 text-[13px] font-medium text-muted transition-colors hover:text-white aria-[current=location]:text-white">
              {label}
              <span aria-hidden="true" className="absolute inset-x-0 bottom-2 h-px origin-left scale-x-0 bg-acid transition-transform group-hover:scale-x-100 group-aria-[current=location]:scale-x-100" />
            </SectionLink>
          ))}
        </nav>
        <div className="hidden justify-self-end lg:block"><Action href={sectionHref("project-inquiry")} onClick={home ? openInquiry : undefined} opensDialog={home}>Let’s Talk</Action></div>
        <div className="flex shrink-0 items-center gap-2 lg:hidden">
          <SectionLink
            href={sectionHref("project-inquiry")}
            {...sectionLinkProps}
            aria-haspopup={home ? "dialog" : undefined}
            onClick={(event) => {
              setOpen(false);
              if (home) openInquiry(event);
            }}
            className="inline-flex min-h-11 items-center gap-1.5 rounded-full bg-acid px-3.5 text-[.8rem] font-semibold whitespace-nowrap text-ink transition-colors active:bg-paper max-[359px]:px-2.5"
          >
            Let’s Talk <ArrowUpRight aria-hidden="true" className="size-3.5 shrink-0" />
          </SectionLink>
          <button ref={toggle} type="button" className="grid size-11 place-items-center rounded-full border border-white/20 bg-white/5 text-paper transition-colors aria-expanded:bg-white/13" aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open} aria-controls="mobile-nav" onClick={() => setOpen(!open)}>
            {open ? <X aria-hidden="true" className="size-5" /> : <Menu aria-hidden="true" className="size-5" />}
          </button>
        </div>
      </div>
      {open && <div aria-hidden="true" onClick={() => setOpen(false)} className="absolute inset-x-0 top-(--header-height) -z-10 h-[calc(100dvh-var(--header-height))] bg-black/45 lg:hidden" />}
      <nav id="mobile-nav" aria-label="Mobile navigation" inert={!open} className={`grid bg-ink transition-[grid-template-rows,opacity] duration-250 lg:hidden ${open ? "grid-rows-[1fr] opacity-100" : "pointer-events-none grid-rows-[0fr] opacity-0"}`}>
        <div className="min-h-0 overflow-hidden">
          <div className="shell grid max-h-[calc(100dvh-var(--header-height))] grid-cols-2 gap-2 overflow-y-auto overscroll-contain pt-2 pb-4">
            {navigation.map(([label, id]) => (
              <SectionLink
                key={id}
                href={sectionHref(id)}
                {...sectionLinkProps}
                aria-current={active === id ? "location" : undefined}
                onClick={() => setOpen(false)}
                className="flex min-h-12 min-w-0 items-center justify-between gap-1.5 rounded-xl border border-white/12 bg-white/[.045] px-3 text-sm font-medium text-paper transition-colors focus-visible:outline-offset-[-3px] active:bg-white/12 aria-[current=location]:border-acid/40 aria-[current=location]:bg-acid/9 aria-[current=location]:text-acid"
              >
                {label}<ArrowUpRight aria-hidden="true" className="size-3.5 shrink-0 opacity-55" />
              </SectionLink>
            ))}
          </div>
        </div>
      </nav>
      <div id="scroll-progress" aria-hidden="true" className="pointer-events-none absolute inset-x-0 -bottom-px h-px origin-left scale-x-0 bg-acid" />
    </header>
  );
}
