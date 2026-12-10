import Link from "next/link";
import { ArrowUpRight, Check, Globe2, Server } from "lucide-react";
import { packages } from "@/data/packages";
import { inquiryPath } from "@/data/site";
import { PackageRail } from "./PackageRail";
import { Eyebrow } from "./ui";

const cardTheme = {
  neutral: "border-white/15 bg-[#15131b] text-paper [--plan-accent:#ddfc5d]",
  violet: "border-[#e0d6ff] bg-[#ddd3ff] text-[#1d1531] [--plan-accent:#553b9c]",
  lime: "border-[#bed663]/35 bg-[#1b2219] text-paper [--plan-accent:#ddfc5d]",
} as const;

export function Packages() {
  return (
    <section id="packages" className="relative isolate overflow-hidden border-y border-white/10 bg-[#100e16] py-16 md:py-32">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_45%_10%,#50349142,transparent_67%)]" />
      <div className="shell">
        <div data-reveal className="mb-6 grid gap-4 md:mb-14 lg:grid-cols-[1.2fr_.8fr] lg:items-end">
          <div>
            <div className="mb-3.5 text-[#c4b8ff] md:mb-5"><Eyebrow>Packages</Eyebrow></div>
            <h2 className="section-title max-w-[14ch] uppercase">Find the right fit.</h2>
          </div>
          <p className="max-w-[36ch] text-sm leading-relaxed text-muted md:text-lg">From a first business site to a custom platform. Every package includes first-year hosting and a domain.</p>
        </div>

        <PackageRail count={packages.length}>
          {packages.map((plan) => (
            <article key={plan.id} id={`package-${plan.id}`} data-reveal-item className={`flex min-w-0 snap-start flex-col rounded-[1.5rem] border p-4 sm:p-6 xl:p-8 ${cardTheme[plan.theme]}`}>
              <div className="mb-4 border-b border-current/16 pb-4 md:mb-5 md:pb-5 xl:mb-6 xl:pb-6">
                <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-2">
                  <h3 className="text-base font-semibold whitespace-nowrap text-[var(--plan-accent)]">{plan.title}</h3>
                  {plan.id === "commerce" && <span className="rounded-full bg-[#1d1531] px-2.5 py-1 font-mono text-[.65rem] font-medium tracking-[.1em] text-[#ddd3ff] uppercase">Most popular</span>}
                </div>
                <p className="mt-3 text-[clamp(2rem,3.3vw,3.45rem)] leading-none font-[650] tracking-[-.07em]">{plan.scope}</p>
                <p className="mt-3 text-sm leading-relaxed opacity-80 md:min-h-16">{plan.description}</p>
              </div>

              <p className="mb-3 font-mono text-[.68rem] tracking-[.12em] uppercase opacity-60">{plan.included.length} features included</p>
              <ul className="space-y-2.5 pb-4 md:pb-5">
                {plan.included.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm leading-relaxed">
                    <Check aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-[var(--plan-accent)]" />
                    {item}
                  </li>
                ))}
              </ul>
              <ul aria-label="First-year hosting and domain" className="space-y-2.5 md:mt-auto border-t border-current/16 pt-4 md:pt-5">
                {plan.hosting.map((item, index) => {
                  const Icon = index === plan.hosting.length - 1 ? Globe2 : Server;
                  return (
                    <li key={item} className="flex items-start gap-2.5 text-sm leading-relaxed">
                      <Icon aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-[var(--plan-accent)]" />
                      {item}
                    </li>
                  );
                })}
              </ul>

              <Link href={inquiryPath("package", plan.id)} className="group mt-5 inline-flex md:mt-6 min-h-12 items-center justify-between gap-2 rounded-full border border-current/30 px-4 text-sm font-semibold transition-colors hover:border-ink hover:bg-ink hover:text-white">
                Request a quote<span className="sr-only"> for {plan.title}</span>
                <ArrowUpRight aria-hidden="true" className="size-4 shrink-0 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>
            </article>
          ))}
        </PackageRail>
      </div>
    </section>
  );
}
