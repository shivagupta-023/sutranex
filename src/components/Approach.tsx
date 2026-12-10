import { ArrowUpRight, Asterisk, Cpu, Gauge, Handshake, LifeBuoy, Lightbulb, Target } from "lucide-react";
import { Eyebrow } from "./ui";

const strengthIcons = [Cpu, Lightbulb, Target, Gauge, Handshake, LifeBuoy];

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
    <section id="approach" className="relative isolate overflow-hidden py-16 md:py-32">
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[36rem] bg-[radial-gradient(ellipse_at_15%_0%,#ddfc5d14,transparent_60%)]" />
      <div className="shell">
        <div data-reveal className="mb-8 grid gap-4 md:mb-14 lg:grid-cols-[1.2fr_.8fr] lg:items-end lg:gap-10">
          <div>
            <div className="mb-3.5 text-acid md:mb-5"><Eyebrow>Why SutraNex</Eyebrow></div>
            <h2 className="section-title max-w-[14ch] uppercase">Why businesses choose SutraNex.</h2>
          </div>
          <div className="grid gap-5">
            <p className="max-w-[38ch] text-sm leading-relaxed text-muted md:text-lg">One team for design, development, and growth, focused on what your customers and your team actually need.</p>
            <a href="#contact" className="group inline-flex w-fit items-center gap-2 text-sm font-semibold text-acid">
              Talk to us about your project
              <ArrowUpRight aria-hidden="true" className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
          </div>
        </div>
        <ul data-reveal-group className="grid gap-2 sm:grid-cols-2 md:gap-3 lg:grid-cols-3">
          {strengths.map(([title, text], index) => {
            const Icon = strengthIcons[index];
            return (
              <li key={title} data-reveal-item className="group relative isolate overflow-hidden rounded-2xl border border-white/10 bg-white/[.03] p-4 transition-colors hover:border-acid/35 sm:p-6 lg:min-h-64 lg:p-7">
                <div aria-hidden="true" className="pointer-events-none absolute -right-16 -bottom-16 -z-10 size-44 rounded-full bg-acid opacity-0 blur-3xl transition-opacity duration-500 group-hover:opacity-[.08]" />
                <div className="flex items-center justify-between gap-4 max-sm:float-left max-sm:mr-3.5">
                  <span className="grid size-10 place-items-center rounded-xl border border-white/12 bg-white/5 text-acid lg:size-12"><Icon aria-hidden="true" className="size-5" strokeWidth={1.6} /></span>
                  <span aria-hidden="true" className="hidden font-mono text-sm text-white/30 sm:block">{String(index + 1).padStart(2, "0")}</span>
                </div>
                <h3 className="text-lg leading-snug font-semibold tracking-[-.035em] sm:mt-8 lg:mt-12 lg:text-[1.35rem]">{title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-muted max-sm:clear-left max-sm:pt-2 sm:mt-2.5">{text}</p>
              </li>
            );
          })}
        </ul>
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

const founders = [
  {
    name: "Shiva",
    role: "Founder & Developer",
    bio: "Passionate about technology, creative development, and building digital experiences that help businesses grow.",
    tone: "bg-[#ddd7f2] text-[#5d48c4]",
  },
  {
    name: "Deepanshu",
    role: "Co-Founder",
    bio: "Focused on understanding each client’s goals and turning them into digital solutions that deliver real results.",
    tone: "bg-[#e6f5b8] text-[#4d6b00]",
  },
];

export function Founder() {
  return (
    <section id="founder" className="bg-paper py-16 text-ink md:py-30">
      <div className="shell">
        <div data-reveal className="mb-7 md:mb-12">
          <div className="mb-2.5 text-[#5d48c4] md:mb-5"><Eyebrow>Meet the founders</Eyebrow></div>
          <h2 className="section-title max-w-[14ch]">The people behind SutraNex.</h2>
        </div>
        <ul data-reveal-group className="grid gap-3 md:grid-cols-2 md:gap-5">
          {founders.map(({ name, role, bio, tone }) => (
            <li key={name} data-reveal-item className="grid grid-cols-[4.75rem_minmax(0,1fr)] items-center gap-x-3.5 gap-y-4 rounded-[1.35rem] border border-black/10 bg-white p-4 md:grid-cols-1 md:items-start md:gap-y-0 md:rounded-[1.75rem] md:p-5 lg:p-6">
              <div aria-hidden="true" className={`relative grid aspect-square place-items-center overflow-hidden rounded-xl md:mb-6 md:aspect-[1.55] md:rounded-2xl ${tone}`}>
                <div className="absolute aspect-square w-[55%] rounded-full border border-current/30 md:w-[42%]" />
                <div className="absolute aspect-square w-[68%] rounded-full border border-dashed border-current/35 md:w-[54%]" />
                <Asterisk className="size-[42%] -rotate-12 md:size-[30%]" strokeWidth={1} />
                <span className="absolute bottom-4 left-5 hidden text-[clamp(3rem,7vw,6rem)] leading-none font-[650] tracking-[-.07em] opacity-15 md:block">{name.charAt(0)}</span>
              </div>
              <div className="min-w-0">
                <h3 className="text-[clamp(1.9rem,8vw,2.4rem)] leading-none font-[650] tracking-[-.06em] md:text-[clamp(2.4rem,4vw,3.75rem)]">{name}</h3>
                <p className="mt-1.5 text-sm font-semibold md:mt-3 md:text-lg">{role}</p>
              </div>
              <p className="col-span-2 max-w-[42ch] text-sm leading-relaxed text-black/70 md:col-span-1 md:mt-3 md:text-base lg:text-lg">{bio}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
