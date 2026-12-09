import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { Animation } from "@/components/Animation";
import { Footer } from "@/components/Contact";
import { Navbar } from "@/components/Navbar";
import { StructuredData } from "@/components/StructuredData";
import { Action, Eyebrow } from "@/components/ui";
import { projects } from "@/data/projects";
import { breadcrumbData, pageMetadata, resourceUrl, websiteId } from "@/lib/seo";

type PageProps = { params: Promise<{ slug: string }> };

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
    title: project.title,
    description: project.description,
    path: `/work/${project.slug}`,
    image: { path: project.image, alt: project.alt },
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
              mainEntity: {
                "@type": "CreativeWork",
                name: project.title,
                genre: project.label,
                description: project.description,
                image: resourceUrl(project.image),
              },
            },
          ],
        }} />
        <Link href="/#work" className="mb-3.5 inline-flex min-h-11 items-center gap-2 text-sm text-muted hover:text-acid md:mb-8"><ArrowLeft aria-hidden="true" className="size-4" />Back to work</Link>
        <div className="relative isolate overflow-hidden rounded-[1.35rem] bg-white/5 md:overflow-visible md:rounded-none md:bg-transparent">
          <div data-hero-enter className="absolute inset-x-0 bottom-0 z-10 px-4 pb-5 md:static md:px-0 md:pb-0">
            <div className="text-acid"><Eyebrow>{project.label}</Eyebrow></div>
            <h1 className="section-title mt-2.5 md:mt-6">{project.title}</h1>
            <p className="mt-1 text-sm text-paper/85 md:mt-4 md:text-xl md:text-muted">{project.category}</p>
          </div>
          <div data-hero-enter className="relative aspect-[1.45] max-h-[42rem] overflow-hidden bg-white/10 md:mt-10 md:aspect-[3/2] md:rounded-xl">
            <Image src={project.image} alt={project.alt} fill preload sizes="(min-width: 1440px) 1280px, 92vw" className="object-cover" />
            <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-linear-to-t from-black/92 via-black/18 to-transparent md:hidden" />
          </div>
        </div>
        <div className="mt-7 grid gap-6 md:mt-10 md:grid-cols-[1.3fr_1fr] md:gap-7">
          <div data-reveal>
            <h2 className="text-2xl font-semibold tracking-tight">Project overview</h2>
            <p className="mt-3 max-w-[55ch] leading-relaxed text-muted">{project.description}</p>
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
      </main>
      <Footer home={false} />
      <Animation />
    </>
  );
}
