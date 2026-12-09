import { Asterisk, ArrowDownRight } from "lucide-react";
import { Eyebrow } from "./ui";

export function About() {
  return (
    <section id="about" className="bg-paper py-16 text-ink md:py-32">
      <div className="shell grid gap-4 md:gap-8 lg:grid-cols-[1fr_3fr]">
        <div data-reveal><Eyebrow>About SutraNex</Eyebrow></div>
        <div data-reveal>
          <h2 className="section-title uppercase">We don’t just build websites. <span className="text-[#5d48c4]">We build digital advantages.</span></h2>
          <div className="mt-6 grid gap-4 border-t border-black/20 pt-5 md:mt-10 md:gap-7 md:pt-7 md:grid-cols-[1fr_auto] md:items-end">
            <p className="max-w-[37rem] text-base leading-relaxed text-black/70 md:text-lg">SutraNex designs and develops websites, online stores, and custom software. We also help businesses improve how their sites perform and how customers find them through search, AI answers, and paid campaigns.</p>
            <a href="#founder" className="group flex min-h-11 w-fit items-center gap-3 text-sm font-semibold hover:text-[#5d48c4]">
              <span className="grid size-11 place-items-center rounded-full bg-ink text-acid"><Asterisk className="size-6" aria-hidden="true" /></span>
              Meet Shiva, our founder <ArrowDownRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
