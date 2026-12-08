import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { projects } from "@/data/projects";
import { Eyebrow } from "./ui";

export function Portfolio() {
  return (
    <section id="work" className="bg-paper py-22 text-ink md:py-32">
      <div className="shell">
        <div data-reveal className="mb-12 grid gap-6 md:mb-16">
          <div className="text-[#5d48c4]"><Eyebrow>Portfolio</Eyebrow></div>
          <h2 className="section-title max-w-[13ch] uppercase">Selected work. Built with purpose.</h2>
        </div>
        <div className="grid gap-12 md:grid-cols-[1.18fr_1fr] md:gap-8">
          {projects.map((project, index) => (
            <article key={project.slug} data-reveal className={index % 2 ? "md:mt-20" : undefined}>
              <Link href={project.detailsUrl ?? `/work/${project.slug}`} aria-label={`${project.title} project details`} className="group block">
                <div className="relative aspect-[4/3] overflow-hidden rounded-lg bg-black/10">
                  <Image src={project.image} alt={project.alt} fill sizes="(min-width: 1440px) 680px, (min-width: 768px) 52vw, 100vw" className="object-cover transition-transform duration-700 group-hover:scale-[1.045] group-focus-visible:scale-[1.045]" />
                  <span className="absolute top-4 left-4 rounded-full bg-ink px-3 py-1.5 font-mono text-[10px] text-paper uppercase">{project.label}</span>
                </div>
                <div className="mt-5 flex items-center justify-between border-b border-black/20 pb-4">
                  <div>
                    <h3 className="text-4xl font-semibold tracking-[-.07em] md:text-5xl">{project.title}</h3>
                    <p className="mt-1 text-sm text-black/65">{project.category}</p>
                  </div>
                  <span className="grid size-11 shrink-0 place-items-center rounded-full border border-black/25 transition-colors group-hover:border-ink group-hover:bg-ink group-hover:text-acid"><ArrowUpRight aria-hidden="true" className="size-5" /></span>
                </div>
              </Link>
              <p className="mt-4 max-w-[49ch] text-sm leading-relaxed text-black/75">{project.description}</p>
              <ul aria-label="Technologies" className="mt-3 flex flex-wrap gap-2">
                {project.technologies.map((technology) => <li key={technology} className="rounded-full border border-black/20 px-2.5 py-1 font-mono text-[10px]">{technology}</li>)}
              </ul>
              {project.liveUrl && <a href={project.liveUrl} className="mt-3 inline-flex items-center gap-2 text-sm underline">View live project <ArrowUpRight aria-hidden="true" className="size-4" /></a>}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
