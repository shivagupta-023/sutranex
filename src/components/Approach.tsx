import { ArrowUpRight, Asterisk } from "lucide-react";
import { Eyebrow } from "./ui";

const strengths = [
  ["Modern Technology", "We choose maintainable tools that suit the job and give your site room to grow."],
  ["Creative Thinking", "We use design and motion to express what makes your business distinctive."],
  ["Business-Focused Approach", "We tie design and development decisions to what your customers and your team need to do."],
  ["Performance-Oriented Development", "We build for fast loading, responsive interactions, and a consistent experience across devices."],
  ["Transparent Communication", "You’ll know what we’re working on, why it matters, and where your input can help."],
  ["Long-Term Support", "We plan for the updates, maintenance, and improvements your site will need after launch."],
];

const phases = [
  ["Discover", "Understand your business, audience, and what the project needs to achieve."],
  ["Strategize", "Agree on scope, creative direction, and how we'll measure progress."],
  ["Build", "Design, develop, and test the experience across devices."],
  ["Launch & Grow", "Go live, review how the site performs, and prioritize improvements."],
];

export function WhyUs() {
  return (
    <section className="py-22 md:py-32">
      <div className="shell grid gap-12 lg:grid-cols-[1fr_1.04fr]">
        <div data-reveal>
          <div className="mb-6 text-acid"><Eyebrow>Why SutraNex</Eyebrow></div>
          <h2 className="section-title uppercase lg:max-w-[11ch]">Why businesses choose SutraNex.</h2>
        </div>
        <dl className="border-t border-white/20">
          {strengths.map(([title, text]) => (
            <div key={title} data-reveal className="grid grid-cols-[1fr_auto] items-start gap-2 border-b border-white/20 py-5">
              <dt className="text-xl font-medium tracking-[-.035em] md:text-2xl">{title}</dt>
              <ArrowUpRight aria-hidden="true" className="size-5 text-acid" />
              <dd className="max-w-[43ch] text-sm leading-relaxed text-muted">{text}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

export function Process() {
  return (
    <section id="process" className="border-y border-white/10 bg-[#111018] py-22 md:py-30">
      <div className="shell">
        <div data-reveal className="mb-13 grid gap-6 md:mb-17">
          <div className="text-[#b8aaff]"><Eyebrow>Our process</Eyebrow></div>
          <h2 className="section-title max-w-[15ch] uppercase">From first idea to final experience.</h2>
        </div>
        <div className="relative border-white/15 md:border-t">
          <span aria-hidden="true" data-process-line className="absolute -top-px hidden h-px w-full origin-left bg-[#b8aaff] md:block" />
          <ol className="grid gap-x-6 md:grid-cols-4">
            {phases.map(([title, text], index) => (
              <li data-reveal key={title} className="grid grid-cols-[2.5rem_1fr] gap-2 border-t border-white/15 py-5 md:block md:border-0 md:pt-7">
                <span className="font-mono text-sm text-[#b8aaff]">{String(index + 1).padStart(2, "0")}</span>
                <div className="md:mt-5">
                  <h3 className="text-2xl font-medium tracking-[-.05em]">{title}</h3>
                  <p className="mt-2 max-w-[30ch] text-sm leading-relaxed text-muted">{text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

export function Founder() {
  return (
    <section id="founder" className="bg-paper py-22 text-ink md:py-30">
      <div className="shell grid gap-8 md:grid-cols-[.8fr_1fr] md:items-center md:gap-16">
        <div aria-hidden="true" className="relative grid aspect-[1.55] place-items-center overflow-hidden rounded-lg bg-[#ddd7f2]">
          <div className="absolute aspect-square w-[55%] rounded-full border border-[#5d48c4]/30" />
          <div className="absolute aspect-square w-[68%] rounded-full border border-dashed border-[#5d48c4]/35" />
          <Asterisk className="size-[40%] -rotate-12 text-[#5d48c4]" strokeWidth={1} />
        </div>
        <div data-reveal>
          <div className="mb-6 text-[#5d48c4]"><Eyebrow>Meet the founder</Eyebrow></div>
          <h2 className="section-title">Shiva</h2>
          <p className="mt-3 text-lg font-semibold">Founder &amp; Developer</p>
          <p className="mt-5 max-w-[38ch] text-lg leading-relaxed text-black/70">Passionate about technology, creative development, and building digital experiences that help businesses grow.</p>
        </div>
      </div>
    </section>
  );
}
