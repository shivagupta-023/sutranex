import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { projects } from "@/data/projects";
import { site } from "@/data/site";
import { Action, Eyebrow, Wordmark } from "@/components/ui";

type PageProps = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((entry) => entry.slug === slug);
  if (!project) notFound();
  const url = site.url ? new URL(`/work/${project.slug}`, site.url) : undefined;
  return {
    title: project.title,
    description: project.description,
    alternates: url ? { canonical: url } : undefined,
    openGraph: { title: `${project.title} | SutraNex`, description: project.description, url, images: url ? [project.image] : undefined },
  };
}

export default async function ProjectPage({ params }: PageProps) {
  const { slug } = await params;
  const project = projects.find((entry) => entry.slug === slug);
  if (!project) notFound();

  return (
    <>
      <header className="border-b border-white/15">
        <div className="shell flex flex-wrap items-center justify-between gap-3 py-5">
          <Wordmark href="/#home" />
          <Link href="/#work" className="inline-flex min-h-11 items-center gap-2 text-sm text-muted hover:text-acid"><ArrowLeft aria-hidden="true" className="size-4" />Back to work</Link>
        </div>
      </header>
      <main className="shell py-16 md:py-24">
        <div className="text-acid"><Eyebrow>{project.label}</Eyebrow></div>
        <h1 className="section-title mt-6">{project.title}</h1>
        <p className="mt-4 text-xl text-muted">{project.category}</p>
        <div className="relative mt-10 aspect-[3/2] max-h-[42rem] overflow-hidden rounded-xl bg-white/10">
          <Image src={project.image} alt={project.alt} fill preload sizes="(min-width: 1440px) 1280px, 95vw" className="object-cover" />
        </div>
        <div className="mt-10 grid gap-7 md:grid-cols-[1.3fr_1fr]">
          <div>
            <h2 className="text-2xl font-semibold tracking-tight">Project overview</h2>
            <p className="mt-3 max-w-[55ch] leading-relaxed text-muted">{project.description}</p>
            <p className="mt-3 max-w-[55ch] leading-relaxed text-muted">{project.approach}</p>
          </div>
          <div>
            <h2 className="text-2xl font-semibold tracking-tight">Technologies</h2>
            <ul className="mt-3 flex flex-wrap gap-2">
              {project.technologies.map((technology) => <li key={technology} className="rounded-full border border-white/20 px-3 py-1 font-mono text-xs">{technology}</li>)}
            </ul>
            {project.liveUrl && <div className="mt-5"><Action href={project.liveUrl}>View live project</Action></div>}
          </div>
        </div>
      </main>
    </>
  );
}
