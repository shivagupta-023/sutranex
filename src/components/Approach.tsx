import { ArrowUpRight, Asterisk } from "lucide-react";
import { Eyebrow } from "./ui";

const strengths = [
  ["Modern Technology", "We choose the stack around your content, workload, and the team that will maintain it."],
  ["Creative Thinking", "We use design and motion to explain ideas, show products, and guide the next step."],
  ["Business-Focused Approach", "We tie design and development decisions to what your customers and your team need to do."],
  ["Performance-Oriented Development", "We test loading, interaction, and layouts across devices, with lighter alternatives for rich motion."],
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
    <section id="approach" className="py-16 md:py-32">
      <div className="shell grid gap-7 md:gap-12 lg:grid-cols-[1fr_1.04fr]">
        <div data-reveal>
          <div className="mb-3.5 text-acid md:mb-6"><Eyebrow>Why SutraNex</Eyebrow></div>
          <h2 className="section-title uppercase lg:max-w-[11ch]">Why businesses choose SutraNex.</h2>
        </div>
        <dl className="border-t border-white/20">
          {strengths.map(([title, text]) => (
            <div key={title} data-reveal className="grid items-start gap-2 border-b border-white/20 py-4 md:grid-cols-[1fr_auto] md:py-5">
              <dt className="text-xl font-medium tracking-[-.035em] md:text-2xl">{title}</dt>
              <ArrowUpRight aria-hidden="true" className="hidden size-5 text-acid md:block" />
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
    <section id="process" className="border-y border-white/10 bg-[#111018] py-16 md:py-30">
      <div className="shell">
        <div data-reveal className="mb-7 grid gap-4 md:mb-17 md:gap-6">
          <div className="text-[#b8aaff]"><Eyebrow>Our process</Eyebrow></div>
          <h2 className="section-title max-w-[15ch] uppercase">From first idea to final experience.</h2>
        </div>
        <div className="relative border-white/15 md:border-t">
          <span aria-hidden="true" data-process-line className="absolute -top-px hidden h-px w-full origin-left bg-[#b8aaff] md:block" />
          <ol className="relative grid gap-x-6 max-md:before:absolute max-md:before:top-5.5 max-md:before:bottom-12 max-md:before:left-[.95rem] max-md:before:w-px max-md:before:bg-[#b8aaff]/26 md:grid-cols-4">
            {phases.map(([title, text], index) => (
              <li data-reveal key={title} className="relative grid grid-cols-[2rem_minmax(0,1fr)] gap-3 py-3.5 md:block md:py-5 md:pt-7">
                <span className="relative grid size-8 shrink-0 place-items-center rounded-full border border-[#b8aaff]/24 bg-[#231d33] font-mono text-[.7rem] text-[#c9beff] md:block md:size-auto md:rounded-none md:border-0 md:bg-transparent md:text-sm md:text-[#b8aaff]">{String(index + 1).padStart(2, "0")}</span>
                <div className="md:mt-5">
                  <h3 className="text-xl font-medium tracking-[-.05em] md:text-2xl">{title}</h3>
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
    <section id="founder" className="bg-paper py-16 text-ink md:py-30">
      <div className="shell grid grid-cols-[4.75rem_minmax(0,1fr)] items-center gap-x-3.5 gap-y-4 rounded-[1.35rem] border border-black/10 bg-white p-4 md:grid-cols-[.8fr_1fr] md:gap-x-16 md:gap-y-5 md:rounded-none md:border-0 md:bg-transparent md:p-0">
        <div aria-hidden="true" className="relative grid aspect-square place-items-center overflow-hidden rounded-xl bg-[#ddd7f2] md:row-span-2 md:aspect-[1.55] md:rounded-lg">
          <div className="absolute aspect-square w-[55%] rounded-full border border-[#5d48c4]/30" />
          <div className="absolute aspect-square w-[68%] rounded-full border border-dashed border-[#5d48c4]/35" />
          <Asterisk className="size-[42%] -rotate-12 text-[#5d48c4] md:size-[40%]" strokeWidth={1} />
        </div>
        <div data-reveal className="min-w-0 md:self-end">
          <div className="mb-2.5 text-[#5d48c4] md:mb-6"><Eyebrow>Meet the founder</Eyebrow></div>
          <h2 className="section-title">Shiva</h2>
          <p className="mt-1.5 text-sm font-semibold md:mt-3 md:text-lg">Founder &amp; Developer</p>
        </div>
        <p data-reveal className="col-span-2 max-w-[38ch] text-sm leading-relaxed text-black/70 md:col-span-1 md:col-start-2 md:self-start md:text-lg">Passionate about technology, creative development, and building digital experiences that help businesses grow.</p>
      </div>
    </section>
  );
}
