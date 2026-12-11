import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { ServiceTabs } from "./ServiceTabs";
import { serviceGroups, servicePath, services, type Service, type ServiceGroup } from "@/data/services";
import { Eyebrow } from "./ui";

export const serviceAccents: Record<ServiceGroup, string> = {
  web: "[--service-accent:#ddfc5d]",
  software: "[--service-accent:#bfb0ff]",
  growth: "[--service-accent:#83e6ff]",
  video: "[--service-accent:#ffab76]",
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
          <p className="max-w-[36ch] text-sm leading-relaxed text-muted md:text-lg">Build a better website, launch a store, connect your business systems, create videos, or help customers find you.</p>
        </div>

        <ServiceTabs tabs={serviceGroups.map(({ id, title }) => ({ id, title, accent: serviceAccents[id], count: services.filter((service) => service.group === id).length }))}>
          {serviceGroups.map((group, groupIndex) => {
            const items = services.filter((service) => service.group === group.id);
            return (
              <section key={group.id} aria-labelledby={`services-${group.id}-title`} className={`${serviceAccents[group.id]} grid gap-3 lg:grid-cols-[minmax(0,20rem)_minmax(0,1fr)] lg:gap-4`}>
                <div className="relative isolate overflow-hidden rounded-2xl border border-white/10 bg-white/[.03] p-4 sm:p-5 lg:flex lg:flex-col lg:p-7">
                  <div aria-hidden="true" className="pointer-events-none absolute -top-24 -right-24 -z-10 size-64 rounded-full bg-[var(--service-accent)] opacity-[.09] blur-3xl" />
                  <p className="font-mono text-xs tracking-[.14em] text-[var(--service-accent)]">{String(groupIndex + 1).padStart(2, "0")} / {String(serviceGroups.length).padStart(2, "0")}</p>
                  <h3 id={`services-${group.id}-title`} className="mt-2 text-2xl leading-tight font-semibold tracking-[-.04em] lg:mt-5 lg:text-[2.1rem]">{group.title}</h3>
                  <p className="mt-2 max-w-[42ch] text-sm leading-relaxed text-muted lg:mt-3 lg:text-base">{group.description}</p>
                  <ul aria-hidden="true" className="mt-6 hidden flex-wrap gap-1.5 lg:flex">
                    {items.map(({ id, icon: Icon }) => (
                      <li key={id} className="grid size-9 place-items-center rounded-lg border border-white/10 bg-white/[.04] text-[var(--service-accent)]"><Icon className="size-4" strokeWidth={1.65} /></li>
                    ))}
                  </ul>
                  <a href="#contact" className="group mt-auto hidden items-center justify-between gap-3 border-t border-white/10 pt-5 text-sm font-semibold text-paper transition-colors hover:text-[var(--service-accent)] lg:mt-10 lg:flex">
                    Discuss a {group.title.toLowerCase()} project
                    <ArrowUpRight aria-hidden="true" className="size-4 shrink-0 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </a>
                </div>
                <ul className="grid gap-2 sm:grid-cols-2 lg:gap-3">
                  {items.slice(0, 4).map((service) => <ServiceCard key={service.id} service={service} />)}
                </ul>
                {items.length > 4 && (
                  <ul className="-mt-1 grid gap-2 sm:grid-cols-2 lg:col-span-2 lg:grid-cols-3 lg:gap-3">
                    {items.slice(4).map((service) => <ServiceCard key={service.id} service={service} />)}
                  </ul>
                )}
              </section>
            );
          })}
        </ServiceTabs>
      </div>
    </section>
  );
}

function ServiceCard({ service: { id, title, icon: Icon, description } }: { service: Service }) {
  return (
    <li id={id} className="relative min-w-0 scroll-mt-32">
      {previousAnchors[id] && <span id={previousAnchors[id]} aria-hidden="true" className="absolute top-0" />}
      <Link
        href={servicePath(id)}
        prefetch={false}
        data-service-spotlight
        className="service-spotlight group relative isolate grid h-full grid-cols-[auto_minmax(0,1fr)_auto] items-start gap-x-3.5 gap-y-1 overflow-hidden rounded-2xl border border-white/10 bg-white/[.035] p-4 transition-colors hover:border-white/30 focus-visible:outline-offset-[-3px] active:border-[var(--service-accent)] sm:grid-cols-[minmax(0,1fr)_auto] sm:gap-y-2 sm:p-5 lg:p-6"
      >
        <span className="col-start-1 row-span-2 row-start-1 grid size-10 place-items-center rounded-xl border border-white/12 bg-white/5 text-[var(--service-accent)] transition-transform duration-300 group-hover:-translate-y-0.5 sm:row-span-1 sm:mb-3 lg:size-11">
          <Icon aria-hidden="true" className="size-5" strokeWidth={1.65} />
        </span>
        <ArrowUpRight aria-hidden="true" className="col-start-3 row-start-1 size-4 text-white/50 transition-[color,transform] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[var(--service-accent)] sm:col-start-2" />
        <h4 className="col-start-2 row-start-1 text-base leading-snug font-semibold tracking-[-.025em] sm:col-span-2 sm:col-start-1 sm:row-start-2 lg:text-lg lg:tracking-[-.035em]">{title}</h4>
        <p className="col-span-2 col-start-2 text-[.8rem] leading-relaxed text-muted sm:col-start-1 sm:text-sm">{description}</p>
      </Link>
    </li>
  );
}
