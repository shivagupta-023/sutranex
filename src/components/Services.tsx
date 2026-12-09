import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { serviceGroups, servicePath, services, type ServiceGroup } from "@/data/services";
import { Eyebrow } from "./ui";

export const serviceAccents: Record<ServiceGroup, string> = {
  web: "[--service-accent:#ddfc5d]",
  software: "[--service-accent:#bfb0ff]",
  growth: "[--service-accent:#83e6ff]",
};

const previousAnchors: Readonly<Record<string, string | undefined>> = {
  "website-development": "performance-optimization",
  "saas-development": "custom-web-development",
  "performance-marketing": "digital-marketing",
  seo: "local-seo",
};

export function Services() {
  return (
    <section id="services" className="relative isolate overflow-hidden py-16 md:py-32">
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[44rem] bg-[radial-gradient(ellipse_at_85%_0%,#30204455,transparent_64%)]" />
      <div className="shell">
        <div data-reveal className="mb-8 grid gap-4 md:mb-12 lg:mb-17 lg:grid-cols-[1.25fr_.75fr] lg:items-end">
          <div>
            <div className="mb-3.5 text-acid md:mb-5"><Eyebrow>Services</Eyebrow></div>
            <h2 className="section-title uppercase">Design. Build. Grow.</h2>
          </div>
          <p className="max-w-[36ch] text-sm leading-relaxed text-muted md:text-lg">Build a better website, launch a store, connect your business systems, or help customers find you.</p>
        </div>

        <div className="grid gap-7 md:gap-13">
          {serviceGroups.map((group) => (
            <section key={group.id} id={`services-${group.id}`} aria-labelledby={`services-${group.id}-title`} className={serviceAccents[group.id]} data-reveal-group>
              <div className="mb-3.5 flex flex-wrap items-baseline justify-between gap-x-5 gap-y-1 border-t border-white/15 pt-3.5 md:mb-4 md:pt-4" data-reveal-item>
                <h3 id={`services-${group.id}-title`} className="text-lg font-semibold tracking-tight text-[var(--service-accent)] md:text-xl">{group.title}</h3>
                <p className="text-xs leading-snug text-muted md:text-sm">{group.description}</p>
              </div>
              <ul className="grid grid-cols-2 gap-2 lg:grid-cols-4">
                {services.filter((service) => service.group === group.id).map(({ id, title, icon: Icon, description }) => (
                  <li key={id} id={id} data-reveal-item className="relative min-w-0">
                    {previousAnchors[id] && <span id={previousAnchors[id]} aria-hidden="true" className="absolute top-0" />}
                    <Link
                      href={servicePath(id)}
                      prefetch={false}
                      data-service-spotlight
                      className="service-spotlight group relative isolate grid h-full min-h-36 grid-cols-[minmax(0,1fr)_auto] content-start gap-y-2 overflow-hidden rounded-2xl border border-white/12 bg-white/[.045] p-3 transition-colors hover:border-white/35 focus-visible:outline-offset-[-3px] active:border-[var(--service-accent)] sm:p-4 lg:min-h-45 lg:bg-white/[.035] lg:p-5"
                    >
                      <span className="col-start-1 row-start-1 mb-1 grid size-9 place-items-center rounded-[.7rem] border border-white/12 bg-white/5 text-[var(--service-accent)] transition-transform duration-300 group-hover:-translate-y-1 lg:mb-4 lg:size-10 lg:rounded-xl">
                        <Icon aria-hidden="true" className="size-5" strokeWidth={1.65} />
                      </span>
                      <h4 className="col-span-2 col-start-1 row-start-2 text-[.925rem] leading-snug font-semibold tracking-[-.025em] sm:text-base lg:text-lg lg:leading-tight lg:tracking-[-.035em]">{title}</h4>
                      <p className="col-span-2 col-start-1 row-start-3 text-xs leading-relaxed text-muted sm:text-sm">{description}</p>
                      <ArrowUpRight aria-hidden="true" className="col-start-2 row-start-1 size-4 self-start text-[var(--service-accent)] lg:text-white/55 transition-[color,transform] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[var(--service-accent)]" />
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>
      </div>
    </section>
  );
}
