import { Asterisk, ArrowDownRight, ArrowUpRight, Plus } from "lucide-react";
import { services } from "@/data/services";
import { Eyebrow } from "./ui";

export function About() {
  return (
    <section id="about" className="bg-paper py-22 text-ink md:py-32">
      <div className="shell grid gap-8 lg:grid-cols-[1fr_3fr]">
        <div data-reveal><Eyebrow>About SutraNex</Eyebrow></div>
        <div data-reveal>
          <h2 className="section-title uppercase">We don’t just build websites. <span className="text-[#5d48c4]">We build digital advantages.</span></h2>
          <div className="mt-10 grid gap-7 border-t border-black/20 pt-7 md:grid-cols-[1fr_auto] md:items-end">
            <p className="max-w-[37rem] text-lg leading-relaxed text-black/70">SutraNex is a technology and digital growth agency focused on helping businesses establish a powerful online presence through modern web development, SEO, and digital solutions.</p>
            <a href="#founder" className="group flex w-fit items-center gap-3 text-sm font-semibold hover:text-[#5d48c4]">
              <span className="grid size-11 place-items-center rounded-full bg-ink text-acid"><Asterisk className="size-6" aria-hidden="true" /></span>
              Meet Shiva, our founder <ArrowDownRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

export function Services() {
  return (
    <section id="services" className="py-22 md:py-32">
      <div className="shell">
        <div data-reveal className="mb-12 flex flex-col gap-6 md:mb-17">
          <div className="text-acid"><Eyebrow>Services</Eyebrow></div>
          <h2 className="section-title max-w-[12ch] uppercase">What we do.</h2>
        </div>
        <div className="grid gap-px overflow-hidden rounded-xl border border-white/15 bg-white/15 md:grid-cols-2">
          {services.map(({ id, title, icon: Icon, description, detail }, index) => (
            <div key={id} className={index === services.length - 1 ? "bg-ink md:col-span-2" : "bg-ink"}>
              <details id={id} className="group relative isolate h-full scroll-mt-27 overflow-hidden bg-ink transition-colors target:bg-white/7 hover:bg-white/6 open:bg-white/6">
                <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top_right,#6a50f444,transparent_65%)] opacity-0 transition-opacity duration-500 group-hover:opacity-100 group-open:opacity-100" />
                <summary className="flex cursor-pointer list-none flex-col items-start gap-3 p-6 focus-visible:outline-offset-[-4px] md:p-8 [&::-webkit-details-marker]:hidden">
                  <Icon aria-hidden="true" className="mb-2 size-7 text-acid transition-transform group-hover:-translate-y-1" strokeWidth={1.5} />
                  <h3 className="text-2xl leading-tight font-medium tracking-[-.045em] md:text-[2rem]">{title}</h3>
                  <p className="max-w-[42ch] text-sm leading-relaxed text-muted md:text-base">{description}</p>
                  <span className="mt-2 inline-flex items-center gap-2 text-xs font-semibold text-acid">
                    <Plus aria-hidden="true" className="size-4 transition-transform group-open:rotate-45" />
                    <span className="group-open:hidden">Explore service</span><span className="hidden group-open:inline">Hide details</span>
                  </span>
                </summary>
                <div className="px-6 pb-6 md:px-8 md:pb-8">
                  <p className="mb-4 text-sm text-paper/85">{detail}</p>
                  <a href="#contact" className="inline-flex items-center gap-2 text-sm font-semibold underline decoration-acid underline-offset-4">Discuss this service <ArrowUpRight aria-hidden="true" className="size-4" /></a>
                </div>
              </details>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
