import Image from "next/image";
import { ArrowDown, Asterisk, Pause, Play } from "lucide-react";
import { HeroKnot } from "./HeroKnot";
import { Action, Eyebrow } from "./ui";

const headline = ["WE BUILD DIGITAL", "EXPERIENCES THAT", "MOVE BUSINESSES", "FORWARD."];

export function Hero() {
  return (
    <section id="home" className="relative isolate overflow-hidden border-b border-white/10 pt-[7.25rem] md:pt-[10rem] lg:min-h-[min(800px,100svh)]">
      <div className="shell relative grid lg:min-h-[38rem] lg:grid-cols-[1fr_1fr]">
        <div className="relative z-10 flex min-w-0 flex-col items-start">
          <div data-hero-enter className="mb-7 text-acid md:mb-9"><Eyebrow>Technology &amp; digital growth agency</Eyebrow></div>
          <h1 className="text-[clamp(2rem,8.55vw,5rem)] leading-[.94] font-[660] tracking-[-.065em] [word-spacing:.035em] lg:w-[115%] lg:text-[clamp(3.6rem,5.55vw,6rem)]">
            {headline.map((line, index) => (
              <span className="block overflow-hidden pb-[.08em]" key={line}>
                <span data-hero-line className={`block ${index === headline.length - 1 ? "text-acid" : ""}`}>{line}</span>
              </span>
            ))}
          </h1>
          <p data-hero-enter className="mt-5 max-w-[29rem] text-base leading-relaxed text-muted md:mt-7 md:text-lg">From powerful websites to intelligent digital growth strategies, SutraNex helps businesses turn ideas into meaningful digital experiences.</p>
          <div data-hero-enter className="mt-7 flex flex-wrap gap-2.5 md:mt-8">
            <Action href="#work" solid>Explore Our Work</Action>
            <Action href="#contact">Start a Project</Action>
          </div>
        </div>
        <div data-hero-enter className="relative mx-auto mt-4 aspect-square w-full max-w-[36rem] lg:absolute lg:top-[-4rem] lg:right-[-3.5rem] lg:mt-0 lg:w-[56%] lg:max-w-none">
          <div className="absolute inset-[8%] rounded-full border border-[#a5a0ff]/15" />
          <div className="absolute inset-[15%] rounded-full border border-dashed border-[#a5a0ff]/20" />
          <div className="absolute inset-x-[2%] top-1/2 border-t border-[#a5a0ff]/12" />
          <div className="absolute inset-y-[2%] left-1/2 border-l border-[#a5a0ff]/12" />
          <div className="pointer-events-none absolute inset-0">
            <HeroKnot />
            <Image src="/images/hero.webp" alt="" fill preload sizes="(min-width: 1024px) 56vw, (min-width: 640px) 576px, 100vw" className="object-contain mix-blend-screen transition-opacity duration-300 peer-data-[ready=true]:opacity-0 [mask-image:radial-gradient(ellipse_at_center,black_46%,transparent_73%)]" />
          </div>
          <Asterisk aria-hidden="true" className="absolute top-[13%] right-[16%] size-6 text-acid lg:size-8 lg:animate-[float-mark_6s_ease-in-out_infinite_alternate]" strokeWidth={1.3} />
          <span aria-hidden="true" className="absolute bottom-[20%] left-[12%] font-mono text-xl text-[#a39aff]">+</span>
        </div>
      </div>
      <div className="shell flex items-center justify-between border-t border-white/12 py-4 text-muted">
        <span className="max-w-[75%] font-mono text-[10px] tracking-[.12em] uppercase sm:text-xs">Building Digital Experiences. Accelerating Business Growth.</span>
        <a href="#about" aria-label="Scroll to About" className="grid size-9 place-items-center rounded-full border border-white/20 transition-colors hover:text-acid"><ArrowDown className="size-4" aria-hidden="true" /></a>
      </div>
    </section>
  );
}

const values = ["Digital Innovation", "Creative Development", "Web Experiences", "Digital Growth", "Smart Solutions"];

export function Marquee() {
  return (
    <div className="relative overflow-hidden bg-acid py-3.5 text-ink">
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
              <span key={value} className="flex items-center gap-7 pr-7 font-mono text-xs font-semibold tracking-[.13em] uppercase md:gap-10 md:pr-10">
                {value}<Asterisk className="size-5" strokeWidth={2.6} />
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
