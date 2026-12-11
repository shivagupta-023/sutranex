import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { Animation } from "@/components/Animation";
import { Footer } from "@/components/Contact";
import { QuestionList } from "@/components/Faq";
import { Navbar } from "@/components/Navbar";
import { StructuredData } from "@/components/StructuredData";
import { TiltStage } from "@/components/TiltStage";
import { Action, Eyebrow } from "@/components/ui";
import { projects } from "@/data/projects";
import { breadcrumbData, organizationId, pageMetadata, resourceUrl, websiteId } from "@/lib/seo";

type PageProps = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }));
}

async function getProject(params: PageProps["params"]) {
  const { slug } = await params;
  const project = projects.find((entry) => entry.slug === slug);
  if (!project) notFound();
  return project;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const project = await getProject(params);
  return pageMetadata({
    title: `${project.title}: ${project.category}`,
    description: `${project.description} ${project.label} by SutraNex, built with ${project.technologies.join(", ")}.`,
    path: `/work/${project.slug}`,
    image: { path: project.image, alt: project.alt },
    keywords: [project.title, project.category, project.label, ...project.technologies, "SutraNex portfolio"],
  });
}

export default async function ProjectPage({ params }: PageProps) {
  const project = await getProject(params);
  const path = `/work/${project.slug}`;
  const url = resourceUrl(path);

  return (
    <>
      <Navbar home={false} />
      <main id="main" tabIndex={-1} className="shell pt-[calc(var(--header-height)+1rem)] pb-13 md:pt-33 md:pb-24">
        <StructuredData data={{
          "@graph": [
            breadcrumbData([["Home", "/"], ["Work", "/#work"], [project.title, path]]),
            {
              "@type": "WebPage",
              "@id": `${url}#webpage`,
              url,
              name: project.title,
              description: project.description,
              isPartOf: { "@id": websiteId },
              speakable: { "@type": "SpeakableSpecification", cssSelector: ["[data-speakable]"] },
              mainEntity: { "@id": `${url}#project` },
            },
            {
              "@type": "CreativeWork",
              "@id": `${url}#project`,
              url,
              name: project.title,
              genre: project.label,
              about: project.category,
              description: `${project.description} ${project.approach}`,
              image: { "@type": "ImageObject", url: resourceUrl(project.image), caption: project.alt },
              keywords: project.technologies.join(", "),
              creator: { "@id": organizationId },
              isPartOf: { "@id": websiteId },
              ...(project.liveUrl && { sameAs: project.liveUrl }),
            },
            {
              "@type": "FAQPage",
              "@id": `${url}#faq`,
              mainEntity: project.answers.map(([question, answer]) => ({
                "@type": "Question",
                name: question,
                acceptedAnswer: { "@type": "Answer", text: answer },
              })),
            },
          ],
        }} />
        <Link href="/#work" className="mb-4 inline-flex min-h-11 items-center gap-2 text-sm text-muted hover:text-acid md:mb-10"><ArrowLeft aria-hidden="true" className="size-4" />Back to work</Link>
        <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-end lg:gap-12">
          <div data-hero-enter>
            <div className="text-acid"><Eyebrow>{project.label}</Eyebrow></div>
            <h1 data-speakable className="section-title mt-3 md:mt-6">{project.title}<span aria-hidden="true" className="text-acid">.</span></h1>
            <p data-speakable className="mt-3 max-w-[48ch] text-sm leading-relaxed text-muted md:mt-5 md:text-lg">{project.description}</p>
          </div>
          <dl data-hero-enter className="grid grid-cols-3 gap-3 border-t border-white/12 pt-4 text-sm lg:min-w-[26rem] lg:gap-6">
            <div><dt className="font-mono text-[.65rem] tracking-[.14em] text-muted uppercase">Type</dt><dd className="mt-1.5 font-medium">{project.label.replace(" Project", "")}</dd></div>
            <div><dt className="font-mono text-[.65rem] tracking-[.14em] text-muted uppercase">Category</dt><dd className="mt-1.5 font-medium">{project.category}</dd></div>
            <div><dt className="font-mono text-[.65rem] tracking-[.14em] text-muted uppercase">Stack</dt><dd className="mt-1.5 font-medium">{project.technologies[0]}</dd></div>
          </dl>
        </div>
        <div data-hero-enter className="relative mt-8 [perspective:1400px] md:mt-12">
          <div aria-hidden="true" className="pointer-events-none absolute inset-x-[8%] -bottom-10 -z-10 h-1/2 rounded-full bg-[#7b5cff]/25 blur-3xl" />
          <TiltStage strength={4}>
            <div className="relative aspect-[1.3] overflow-hidden rounded-[1.35rem] border border-white/10 bg-white/5 [animation:project-reveal_1.2s_cubic-bezier(.22,1,.36,1)_both] sm:aspect-[16/10] md:rounded-2xl lg:aspect-[16/8]">
              <Image src={project.image} alt={project.alt} fill preload sizes="(min-width: 1440px) 1280px, 92vw" className="object-cover [animation:project-drift_16s_ease-in-out_infinite_alternate]" />
              <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-linear-to-t from-black/70 via-transparent to-transparent" />
              <span aria-hidden="true" className="pointer-events-none absolute inset-y-0 -left-full w-1/3 skew-x-[-18deg] bg-linear-to-r from-transparent via-white/10 to-transparent [animation:orbit-sheen_6s_ease-in-out_1.4s_infinite]" />
            </div>
            <ul aria-label="Technologies" className="absolute bottom-4 left-4 flex flex-wrap gap-2 [transform:translateZ(60px)] md:bottom-8 md:left-8">
              {project.technologies.map((technology, index) => (
                <li key={technology} className="flex items-center gap-2 rounded-full border border-white/15 bg-[#121019]/85 px-3 py-1.5 font-mono text-[.68rem] text-paper shadow-[0_14px_30px_-12px_#000] [animation:orbit-chip_4.5s_ease-in-out_infinite_alternate] md:px-3.5 md:py-2 md:text-xs" style={{ animationDelay: `${index * -1.3}s` }}>
                  <span aria-hidden="true" className="size-1.5 rounded-full bg-acid shadow-[0_0_8px_#ddfc5d]" />{technology}
                </li>
              ))}
            </ul>
          </TiltStage>
        </div>
        <div className="mt-12 grid gap-6 md:mt-20 md:grid-cols-[1.3fr_1fr] md:gap-7">
          <div data-reveal>
            <h2 className="text-2xl font-semibold tracking-tight">Project approach</h2>
            <p className="mt-3 max-w-[55ch] leading-relaxed text-muted">{project.approach}</p>
          </div>
          <div data-reveal>
            <h2 className="text-2xl font-semibold tracking-tight">Technologies</h2>
            <ul className="mt-3 flex flex-wrap gap-2">
              {project.technologies.map((technology) => <li key={technology} className="rounded-full border border-white/20 px-3 py-1 font-mono text-xs">{technology}</li>)}
            </ul>
            {project.liveUrl && <div className="mt-5"><Action href={project.liveUrl}>View live project</Action></div>}
          </div>
        </div>
        <section aria-labelledby="project-faq-title" className="mt-14 grid gap-8 border-t border-white/12 pt-12 md:mt-24 md:pt-20 lg:grid-cols-[.72fr_1.28fr] lg:gap-16">
          <h2 id="project-faq-title" data-reveal className="max-w-[13ch] text-[clamp(2.15rem,4.4vw,4.5rem)] leading-none font-[640] tracking-[-.06em] lg:sticky lg:top-[calc(var(--header-height)+2.5rem)] lg:self-start">Common questions.</h2>
          <QuestionList answers={project.answers} />
        </section>
      </main>
      <Footer home={false} />
      <Animation />
    </>
  );
}
