import Image from "next/image";
import { ArrowDown, ArrowDownRight, Asterisk, Pause, Play } from "lucide-react";
import { serviceGroups } from "@/data/services";
import { HeroKnot } from "./HeroKnot";
import { Action, Eyebrow } from "./ui";

const headline = ["WE BUILD DIGITAL", "EXPERIENCES THAT", "MOVE BUSINESSES", "FORWARD."];

function HeroArtwork() {
  return (
    <div
      data-hero-enter
      aria-hidden="true"
      className="pointer-events-none relative row-start-3 aspect-[1.7] w-full overflow-hidden rounded-[1.35rem] border border-[#a39aff]/24 bg-[radial-gradient(ellipse_at_55%_115%,#2e1c6888,transparent_70%),linear-gradient(155deg,#181326,#0b0a12_72%)] sm:col-start-2 sm:row-span-4 sm:row-start-1 sm:aspect-[1.02] sm:self-center lg:absolute lg:top-[-4rem] lg:right-[-3.5rem] lg:aspect-square lg:w-[56%] lg:overflow-visible lg:border-0 lg:bg-none"
    >
      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,#b8aaff12_1px,transparent_1px),linear-gradient(to_bottom,#b8aaff12_1px,transparent_1px)] bg-size-[1.5rem_1.5rem] [mask-image:radial-gradient(ellipse,black,transparent_76%)] lg:hidden" />
      <div className="absolute top-1/2 left-1/2 aspect-square h-[116%] -translate-x-1/2 -translate-y-1/2 lg:inset-0 lg:size-full lg:translate-none">
        <div className="absolute inset-[8%] rounded-full border border-[#a5a0ff]/19" />
        <div className="absolute inset-[15%] rounded-full border border-dashed border-[#a5a0ff]/24" />
        <div className="absolute inset-x-[2%] top-1/2 border-t border-[#a5a0ff]/12" />
        <div className="absolute inset-y-[2%] left-1/2 border-l border-[#a5a0ff]/12" />
        <div className="absolute inset-0">
          <HeroKnot />
          <Image src="/images/hero.webp" alt="" fill preload sizes="(min-width: 1024px) 56vw, (min-width: 640px) 46vw, 66vw" className="object-contain mix-blend-screen transition-opacity duration-300 peer-data-[ready=true]:opacity-0 [mask-image:radial-gradient(ellipse_at_center,black_46%,transparent_73%)]" />
        </div>
      </div>
      <Asterisk className="absolute top-[13%] right-[8%] size-5 text-acid lg:right-[16%] lg:size-8 lg:animate-[float-mark_6s_ease-in-out_infinite_alternate]" strokeWidth={1.3} />
      <span className="absolute bottom-[13%] left-[8%] font-mono text-lg text-[#a39aff] lg:bottom-[20%] lg:left-[12%] lg:text-xl">+</span>
    </div>
  );
}

export function Hero() {
  return (
    <section id="home" className="relative isolate overflow-hidden border-b border-white/10 pt-[calc(var(--header-height)+1.15rem)] pb-5 sm:pt-[calc(var(--header-height)+2.5rem)] sm:pb-9 lg:min-h-[min(800px,100svh)] lg:pt-[10rem] lg:pb-0">
      <div className="shell relative grid gap-y-3.5 sm:grid-cols-[1.08fr_.92fr] sm:gap-x-6 sm:gap-y-4 lg:min-h-[38rem] lg:grid-cols-2 lg:gap-0">
        <div className="contents lg:relative lg:z-10 lg:flex lg:min-w-0 lg:flex-col lg:items-start">
          <div data-hero-enter className="row-start-1 self-start text-acid max-[359px]:[&>p]:text-[.625rem] max-[359px]:[&>p]:tracking-[.11em] lg:mb-9"><Eyebrow>Technology &amp; digital growth agency</Eyebrow></div>
          <h1 className="row-start-2 text-[clamp(1.9rem,8.85vw,3.9rem)] leading-[.94] font-[660] tracking-[-.065em] [word-spacing:.035em] sm:text-[clamp(2rem,4.62vw,3.85rem)] lg:w-[115%] lg:text-[clamp(3.6rem,5.55vw,6rem)]">
            {headline.map((line, index) => (
              <span className="block overflow-hidden pb-[.08em]" key={line}>
                <span data-hero-line className={`block ${index === headline.length - 1 ? "text-acid" : ""}`}>{line}</span>
              </span>
            ))}
          </h1>
          <p data-hero-enter className="row-start-5 max-w-[34rem] text-sm leading-relaxed text-muted sm:row-start-3 lg:mt-7 lg:max-w-[29rem] lg:text-lg">SutraNex designs websites and 3D experiences, builds custom business software, and helps customers find you through search and performance marketing.</p>
          <div data-hero-enter className="row-start-4 grid grid-cols-2 gap-2 sm:max-w-[24rem] lg:mt-8 lg:flex lg:max-w-none lg:flex-wrap lg:gap-2.5 max-lg:[&>a]:w-full max-lg:[&>a]:justify-between max-lg:[&>a]:gap-1.5 max-lg:[&>a]:px-3 max-[359px]:[&>a]:text-xs max-lg:[&>a>svg]:size-3.5">
            <Action href="#work" solid>Explore Our Work</Action>
            <Action href="#contact">Start a Project</Action>
          </div>
        </div>

        <HeroArtwork />
      </div>
      <div className="shell hidden items-center justify-between border-t border-white/12 py-4 text-muted lg:flex">
        <span className="max-w-[75%] font-mono text-xs tracking-[.12em] uppercase">Building Digital Experiences. Accelerating Business Growth.</span>
        <a href="#about" aria-label="Scroll to About" className="grid size-9 place-items-center rounded-full border border-white/20 transition-colors hover:text-acid"><ArrowDown className="size-4" aria-hidden="true" /></a>
      </div>
    </section>
  );
}

const values = ["Web Design & Development", "3D Web Experiences", "E-commerce", "Business Software", "Search & Performance Marketing"];

export function Marquee() {
  return (
    <>
      <nav aria-label="Explore capabilities" className="bg-acid text-ink lg:hidden">
        <ul className="shell grid grid-cols-3 divide-x divide-ink/20">
          {serviceGroups.map(({ id, title }) => (
            <li key={id}>
              <a href={`#services-${id}`} className="flex min-h-12 items-center justify-between gap-1 px-2 py-2 text-[.7rem] leading-tight font-semibold transition-colors hover:bg-ink/10 focus-visible:outline-offset-[-3px] sm:px-4 sm:text-sm">
                {title}<ArrowDownRight aria-hidden="true" className="size-3 shrink-0 sm:size-4" />
              </a>
            </li>
          ))}
        </ul>
      </nav>
      <div className="relative hidden overflow-hidden bg-acid py-3.5 text-ink lg:block">
        <ul className="sr-only">{values.map((value) => <li key={value}>{value}</li>)}</ul>
        <input id="pause-marquee" type="checkbox" className="peer sr-only motion-reduce:hidden" aria-label="Pause the scrolling values" />
        <label htmlFor="pause-marquee" className="absolute inset-y-0 right-0 z-10 grid w-12 cursor-pointer place-items-center border-l border-ink/20 bg-acid peer-focus-visible:outline-2 peer-focus-visible:-outline-offset-4 peer-focus-visible:outline-ink motion-reduce:hidden">
          <Pause aria-hidden="true" className="size-4 marquee-pause" />
          <Play aria-hidden="true" className="marquee-play hidden size-4" />
        </label>
        <div aria-hidden="true" className="flex w-max animate-[marquee_32s_linear_infinite] peer-checked:[animation-play-state:paused] hover:[animation-play-state:paused] motion-reduce:animate-none">
          {[0, 1].map((copy) => (
            <div key={copy} className="flex shrink-0">
              {values.map((value) => (
                <span key={value} className="flex items-center gap-10 pr-10 font-mono text-xs font-semibold tracking-[.13em] uppercase">
                  {value}<Asterisk className="size-5" strokeWidth={2.6} />
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
