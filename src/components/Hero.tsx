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
      className="pointer-events-none relative mx-auto aspect-square w-[min(100%,26rem)] sm:w-[min(100%,32rem)] lg:mx-0 lg:-mr-[8%] lg:w-[118%] lg:max-w-[46rem] lg:justify-self-end"
    >
      <div className="absolute inset-[14%] rounded-full bg-[radial-gradient(circle,#5b3cff55,#2a1a8a22_45%,transparent_70%)] blur-2xl" />
      <div className="absolute inset-[4%] rounded-full border border-[#a5a0ff]/15" />
      <div className="absolute inset-[12%] animate-[spin_60s_linear_infinite] rounded-full border border-dashed border-[#a5a0ff]/20 motion-reduce:animate-none" />
      <div className="absolute inset-x-0 top-1/2 border-t border-[#a5a0ff]/10" />
      <div className="absolute inset-y-0 left-1/2 border-l border-[#a5a0ff]/10" />
      <div className="absolute inset-0">
        <HeroKnot />
        <Image src="/images/hero.webp" alt="" fill preload sizes="(min-width: 1024px) 50vw, 90vw" className="object-contain mix-blend-screen transition-opacity duration-300 peer-data-[ready=true]:opacity-0 [mask-image:radial-gradient(ellipse_at_center,black_46%,transparent_73%)]" />
      </div>
      <div className="absolute bottom-[3%] left-1/2 h-[6%] w-[46%] -translate-x-1/2 rounded-[50%] bg-[#4b2fff]/25 blur-2xl" />
      <Asterisk className="absolute top-[9%] right-[10%] size-6 text-acid lg:size-9 lg:animate-[float-mark_6s_ease-in-out_infinite_alternate]" strokeWidth={1.3} />
      <span className="absolute bottom-[14%] left-[7%] font-mono text-lg text-[#a39aff] lg:text-2xl">+</span>
    </div>
  );
}

export function Hero() {
  return (
    <section id="home" className="relative isolate overflow-hidden border-b border-white/10 pt-[calc(var(--header-height)+2rem)] pb-8 sm:pt-[calc(var(--header-height)+3rem)] lg:flex lg:min-h-[min(940px,100svh)] lg:flex-col lg:pt-(--header-height) lg:pb-0">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_60%_55%_at_78%_45%,#2b1a7a33,transparent_70%)]" />
      <div className="shell grid items-center gap-y-6 sm:gap-y-8 lg:flex-1 lg:grid-cols-[1.08fr_.92fr] lg:gap-x-4 lg:py-10">
        <div className="relative z-10 flex min-w-0 flex-col items-start @container">
          <div data-hero-enter className="mb-5 text-acid max-sm:[&>p]:gap-2 max-sm:[&>p]:text-[.66rem] max-sm:[&>p]:tracking-[.1em] max-[359px]:[&>p]:text-[.6rem] max-[359px]:[&>p]:tracking-[.06em] lg:mb-8"><Eyebrow>Technology &amp; digital growth agency</Eyebrow></div>
          <h1 className="w-full text-[clamp(2.1rem,10.6cqi,6.1rem)] leading-[.93] font-[660] tracking-[-.06em] [word-spacing:.035em]">
            {headline.map((line, index) => (
              <span className="block overflow-hidden pb-[.08em]" key={line}>
                <span data-hero-line className={`block whitespace-nowrap ${index === headline.length - 1 ? "text-acid" : ""}`}>{line}</span>
              </span>
            ))}
          </h1>
          <p data-hero-enter className="mt-5 max-w-[30rem] text-[.95rem] leading-relaxed text-muted sm:text-base lg:mt-8 lg:text-lg">SutraNex designs websites and 3D experiences, builds custom business software, and helps customers find you through search and performance marketing.</p>
          <div data-hero-enter className="mt-7 grid w-full grid-cols-2 gap-2.5 sm:flex sm:w-auto sm:flex-wrap lg:mt-10 max-sm:[&>a]:w-full max-sm:[&>a]:justify-between max-sm:[&>a]:gap-1 max-sm:[&>a]:px-3.5 max-sm:[&>a]:text-[.8rem] max-sm:[&>a]:whitespace-nowrap max-[359px]:[&>a]:px-3 max-[359px]:[&>a]:text-[.72rem]">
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

const values = ["Web Design & Development", "3D Web Experiences", "E-commerce", "Business Software", "Video Production", "Motion & 3D Animation", "Search & Performance Marketing"];

export function Marquee() {
  return (
    <>
      <nav aria-label="Explore capabilities" className="bg-acid text-ink lg:hidden">
        <ul className="shell grid grid-cols-2 divide-ink/20 sm:grid-cols-4 sm:divide-x max-sm:[&>li]:border-ink/20 max-sm:[&>li:nth-child(odd)]:border-r max-sm:[&>li:nth-child(-n+2)]:border-b">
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
