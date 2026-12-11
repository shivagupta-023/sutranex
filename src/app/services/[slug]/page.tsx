import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, ChevronRight } from "lucide-react";
import { Animation } from "@/components/Animation";
import { Footer } from "@/components/Contact";
import { QuestionList } from "@/components/Faq";
import { Navbar } from "@/components/Navbar";
import { serviceAccents } from "@/components/Services";
import { ServiceOrbit } from "@/components/ServiceOrbit";
import { StructuredData } from "@/components/StructuredData";
import { Action, Eyebrow } from "@/components/ui";
import { packages } from "@/data/packages";
import { serviceGroups, servicePath, services } from "@/data/services";
import { inquiryPath } from "@/data/site";
import { breadcrumbData, organizationId, pageMetadata, resourceUrl, websiteId } from "@/lib/seo";

type PageProps = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return services.map(({ id }) => ({ slug: id }));
}

async function getService(params: PageProps["params"]) {
  const { slug } = await params;
  const service = services.find(({ id }) => id === slug);
  if (!service) notFound();
  return service;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const service = await getService(params);
  const group = serviceGroups.find(({ id }) => id === service.group)!;
  const included = service.deliverables.map(([title]) => title.toLowerCase()).join(", ");
  return pageMetadata({
    title: `${service.title} Services`,
    description: `${service.description} SutraNex covers ${included}. ${service.bestFor}`,
    path: servicePath(service.id),
    image: false,
    keywords: [service.title, `${service.title} services`, `${service.title} company`, group.title, ...service.deliverables.map(([title]) => title), "SutraNex"],
  });
}

export default async function ServicePage({ params }: PageProps) {
  const service = await getService(params);
  const group = serviceGroups.find(({ id }) => id === service.group)!;
  const related = services.filter(({ group: id, id: serviceId }) => id === service.group && serviceId !== service.id);
  const matchingPackages = packages.filter((plan) => plan.relatedServices.some((id) => id === service.id));
  const path = servicePath(service.id);
  const url = resourceUrl(path);

  return (
    <>
      <Navbar home={false} />
      <main id="main" tabIndex={-1} className={serviceAccents[service.group]}>
        <StructuredData data={{
          "@graph": [
            breadcrumbData([["Home", "/"], ["Services", "/#services"], [service.title, path]]),
            {
              "@type": "WebPage",
              "@id": `${url}#webpage`,
              url,
              name: `${service.title} Services`,
              description: service.summary,
              isPartOf: { "@id": websiteId },
              about: { "@id": `${url}#service` },
              mainEntity: { "@id": `${url}#service` },
              speakable: { "@type": "SpeakableSpecification", cssSelector: ["[data-speakable]"] },
            },
            {
              "@type": "Service",
              "@id": `${url}#service`,
              url,
              name: service.title,
              serviceType: service.title,
              category: group.title,
              description: service.summary,
              provider: { "@id": organizationId },
              audience: { "@type": "Audience", audienceType: service.bestFor },
              hasOfferCatalog: {
                "@type": "OfferCatalog",
                name: `${service.title} deliverables`,
                itemListElement: service.deliverables.map(([name, description]) => ({
                  "@type": "Offer",
                  itemOffered: { "@type": "Service", name, description },
                })),
              },
              isRelatedTo: related.map(({ id, title }) => ({ "@type": "Service", name: title, url: resourceUrl(servicePath(id)) })),
              ...(matchingPackages.length > 0 && {
                offers: matchingPackages.map((plan) => ({ "@type": "Offer", name: plan.title, description: plan.description, url: resourceUrl(`/#package-${plan.id}`) })),
              }),
            },
            {
              "@type": "FAQPage",
              "@id": `${url}#faq`,
              mainEntity: service.answers.map(([question, answer]) => ({
                "@type": "Question",
                name: question,
                acceptedAnswer: { "@type": "Answer", text: answer },
              })),
            },
          ],
        }} />

        <section className="relative isolate overflow-hidden border-b border-white/12 pt-[calc(var(--header-height)+.85rem)] pb-11 md:pt-34 md:pb-22">
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_78%_0%,#33255380,transparent_62%)]" />
          <div className="shell">
            <nav aria-label="Breadcrumb" className="mb-3.5 md:mb-13">
              <ol className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-sm text-muted">
                <li className="hidden md:block"><Link href="/#home" className="hover:text-white">Home</Link></li>
                <li className="flex items-center gap-2.5">
                  <ChevronRight aria-hidden="true" className="hidden size-3.5 md:block" />
                  <Link href="/#services" className="inline-flex min-h-11 w-fit items-center gap-2 hover:text-white md:min-h-0">
                    <span className="flex items-center gap-2 md:hidden"><ArrowLeft aria-hidden="true" className="size-4" /> All services</span>
                    <span className="hidden md:inline">Services</span>
                  </Link>
                </li>
                <li aria-current="page" className="hidden items-center gap-2.5 text-paper md:flex"><ChevronRight aria-hidden="true" className="size-3.5 text-muted" />{service.title}</li>
              </ol>
            </nav>
            <div className="grid gap-4 lg:grid-cols-[1.04fr_.96fr] lg:items-center lg:gap-14">
              <div className="contents lg:block lg:min-w-0">
                <div data-hero-enter className="row-start-1 text-[var(--service-accent)] lg:mb-5"><Eyebrow>{group.title}</Eyebrow></div>
                <h1 data-hero-enter data-speakable className="row-start-2 text-[clamp(2.35rem,10vw,3.85rem)] lg:text-[clamp(2.6rem,6vw,6.25rem)] leading-[.95] font-[650] tracking-[-.065em] text-balance">{service.title}<span aria-hidden="true" className="text-[var(--service-accent)]">.</span></h1>
                <p data-hero-enter data-speakable className="row-start-4 max-w-[53ch] text-sm leading-relaxed text-muted md:text-lg lg:mt-6">{service.summary}</p>
                <div data-hero-enter className="row-start-5 flex flex-wrap items-center gap-4 max-md:[&>a:first-child]:w-full max-md:[&>a:first-child]:justify-between lg:mt-7">
                  <Action href={inquiryPath("service", service.id)} solid>Discuss this service</Action>
                  <Link href="/#services" className="hidden min-h-11 items-center gap-2 text-sm font-medium text-muted hover:text-white md:inline-flex">
                    <ArrowLeft aria-hidden="true" className="size-4" /> All services
                  </Link>
                </div>
              </div>
              <div className="row-start-3 lg:row-auto"><ServiceOrbit service={service} /></div>
            </div>
          </div>
        </section>

        <section className="bg-paper py-13 text-ink md:py-24">
          <div className="shell grid gap-7 lg:grid-cols-[.72fr_1.28fr] lg:gap-16">
            <div data-reveal>
              <h2 className="text-[clamp(2.25rem,4.8vw,5rem)] leading-[.98] font-[650] tracking-[-.065em]">What we deliver.</h2>
              <p className="mt-4 max-w-[38ch] text-sm leading-relaxed text-black/70 md:text-base">SutraNex {service.title.toLowerCase()} includes {service.deliverables.map(([title]) => title.toLowerCase()).join(", ").replace(/, ([^,]*)$/, ", and $1")}.</p>
              <p className="mt-6 text-sm font-semibold text-[#543c98]">Best suited for</p>
              <p className="mt-1.5 max-w-[35ch] text-sm leading-relaxed text-black/70 md:text-base">{service.bestFor}</p>
              {matchingPackages.length > 0 && (
                <ul aria-label="Related packages" className="mt-5 flex flex-wrap gap-2">
                  {matchingPackages.map(({ id, title }) => (
                    <li key={id}>
                      <Link href={`/#package-${id}`} className="inline-flex min-h-10 items-center gap-1.5 rounded-full border border-black/20 px-3 text-sm font-medium transition-colors hover:bg-ink hover:text-white">
                        {title}<ArrowUpRight aria-hidden="true" className="size-3.5" />
                      </Link>
                    </li>
                  ))}
                </ul>
              )}
            </div>
            <dl className="divide-y divide-black/15 border-y border-black/15" data-reveal-group>
              {service.deliverables.map(([title, description]) => (
                <div key={title} data-reveal-item className="grid gap-2 py-5 sm:grid-cols-[.86fr_1.14fr] sm:gap-5 md:py-6">
                  <dt className="text-xl leading-tight font-semibold tracking-tight">{title}</dt>
                  <dd className="text-sm leading-relaxed text-black/75 md:text-base">{description}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        <section className="bg-[#121019] py-13 md:py-24">
          <div className="shell grid gap-8 lg:grid-cols-[.72fr_1.28fr] lg:gap-16">
            <h2 data-reveal className="max-w-[13ch] text-[clamp(2.15rem,4.4vw,4.5rem)] leading-none font-[640] tracking-[-.06em] lg:sticky lg:top-[calc(var(--header-height)+2.5rem)] lg:self-start">Common questions.</h2>
            <QuestionList answers={service.answers} />
          </div>
        </section>

        <section className="border-t border-white/12 py-13 md:py-20">
          <div className="shell">
            <h2 className="mb-7 text-3xl font-semibold tracking-tight md:text-4xl">Related services</h2>
            <ul data-reveal-group className="grid gap-2 md:grid-cols-3">
              {related.map(({ id, title, description, icon: Icon }) => (
                <li key={id} data-reveal-item>
                  <Link href={servicePath(id)} prefetch={false} data-service-spotlight className="service-spotlight group relative isolate grid h-full grid-cols-[auto_minmax(0,1fr)_auto] items-start gap-3 overflow-hidden rounded-2xl border border-white/12 bg-white/[.035] p-4 transition-colors hover:border-white/30 md:grid-cols-[minmax(0,1fr)_auto] md:p-6">
                    <Icon aria-hidden="true" className="size-5 text-[var(--service-accent)] md:mb-2" />
                    <div className="md:col-span-2 md:col-start-1 md:row-start-2">
                      <h3 className="text-base leading-tight font-semibold md:text-lg">{title}</h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-muted md:mt-2">{description}</p>
                    </div>
                    <ArrowUpRight aria-hidden="true" className="size-4 text-[var(--service-accent)] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 md:col-start-2 md:row-start-1" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
      </main>
      <Footer home={false} />
      <Animation />
    </>
  );
}
