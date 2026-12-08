"use client";

import { useEffect, useRef, useState, type MouseEvent } from "react";
import { Menu, X } from "lucide-react";
import { navigation } from "@/data/site";
import { Action, Wordmark } from "./ui";

function openInquiry(event: MouseEvent<HTMLAnchorElement>) {
  if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
  if (!window.dispatchEvent(new Event("sutranex:open-inquiry", { cancelable: true }))) {
    event.preventDefault();
  }
}

export function Navbar() {
  const [active, setActive] = useState("home");
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const sections = navigation.map(([, id]) => document.getElementById(id));
    let frame = 0;
    const update = () => {
      let current = "home";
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
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 border-b transition-colors ${scrolled || open ? "border-white/12 bg-ink/95 backdrop-blur-xl" : "border-white/10 bg-ink/40"}`}
      onKeyDown={(event) => {
        if (event.key === "Escape" && open) {
          setOpen(false);
          toggle.current?.focus();
        }
      }}
    >
      <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:z-10 focus:bg-acid focus:p-3 focus:text-ink">Skip to content</a>
      <div className="shell flex h-[4.75rem] items-center justify-between lg:grid lg:grid-cols-[1fr_auto_1fr]">
        <div onClick={() => setOpen(false)}><Wordmark /></div>
        <nav aria-label="Main navigation" className="hidden items-center gap-8 lg:flex">
          {navigation.map(([label, id]) => (
            <a key={id} href={`#${id}`} aria-current={active === id ? "location" : undefined} className="group relative py-4 text-[13px] font-medium text-muted transition-colors hover:text-white aria-[current=location]:text-white">
              {label}
              <span aria-hidden="true" className="absolute inset-x-0 bottom-2 h-px origin-left scale-x-0 bg-acid transition-transform group-hover:scale-x-100 group-aria-[current=location]:scale-x-100" />
            </a>
          ))}
        </nav>
        <div className="hidden justify-self-end lg:block"><Action href="#project-inquiry" onClick={openInquiry} opensDialog>Let’s Talk</Action></div>
        <button ref={toggle} type="button" className="grid size-11 place-items-center rounded-full border border-white/25 lg:hidden" aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open} aria-controls="mobile-nav" onClick={() => setOpen(!open)}>
          {open ? <X /> : <Menu />}
        </button>
      </div>
      <nav id="mobile-nav" aria-label="Mobile navigation" inert={!open} className={`grid transition-[grid-template-rows,opacity] duration-300 lg:hidden ${open ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"}`}>
        <div className="overflow-hidden">
          <div className="shell grid pb-5">
            {navigation.map(([label, id]) => (
              <a key={id} href={`#${id}`} aria-current={active === id ? "location" : undefined} onClick={() => setOpen(false)} className="border-t border-white/15 px-2 py-3 text-xl aria-[current=location]:text-acid">{label}</a>
            ))}
            <a
              href="#project-inquiry"
              aria-haspopup="dialog"
              onClick={(event) => {
                toggle.current?.focus();
                setOpen(false);
                openInquiry(event);
              }}
              className="mt-2 flex min-h-11 w-fit items-center rounded-full bg-acid px-5 text-sm font-semibold text-ink"
            >Let’s Talk</a>
          </div>
        </div>
      </nav>
      <div id="scroll-progress" aria-hidden="true" className="pointer-events-none absolute inset-x-0 -bottom-px h-px origin-left scale-x-0 bg-acid" />
    </header>
  );
}
