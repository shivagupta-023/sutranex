import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { projects } from "@/data/projects";
import { Eyebrow } from "./ui";

export function Portfolio() {
  return (
    <section id="work" className="bg-paper py-16 text-ink md:py-32">
      <div className="shell">
        <div data-reveal className="mb-7 grid gap-4 md:mb-16 md:gap-6">
          <div className="text-[#5d48c4]"><Eyebrow>Portfolio</Eyebrow></div>
          <h2 className="section-title max-w-[16ch] uppercase md:max-w-[13ch]">Selected work. Built with purpose.</h2>
        </div>
        <div className="grid gap-5 md:grid-cols-[1.18fr_1fr] md:gap-8">
          {projects.map((project, index) => (
            <article key={project.slug} data-reveal className={`overflow-hidden rounded-[1.35rem] border border-black/12 bg-white md:overflow-visible md:rounded-none md:border-0 md:bg-transparent ${index % 2 ? "md:mt-20" : ""}`}>
              <Link href={project.detailsUrl ?? `/work/${project.slug}`} aria-label={`${project.title} project details`} className="group relative block focus-visible:outline-offset-[-3px] md:focus-visible:outline-offset-4">
                <div className="relative aspect-[1.45] overflow-hidden bg-[#1c1925] md:aspect-[4/3] md:rounded-lg md:bg-black/10">
                  <Image src={project.image} alt={project.alt} fill sizes="(min-width: 1440px) 680px, (min-width: 768px) 52vw, 92vw" className="object-cover transition-transform duration-700 group-hover:scale-[1.045] group-focus-visible:scale-[1.045]" />
                  <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-linear-to-t from-black/92 via-black/16 to-transparent md:hidden" />
                  <span className="absolute top-3.5 left-3.5 rounded-full bg-ink/90 px-3 py-1.5 font-mono text-[10px] text-paper uppercase md:top-4 md:left-4 md:bg-ink">{project.label}</span>
                </div>
                <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 px-4 pb-4 text-paper sm:px-5 sm:pb-5 md:static md:mt-5 md:items-center md:border-b md:border-black/20 md:px-0 md:pb-4 md:text-ink">
                  <div className="min-w-0">
                    <h3 className="text-[2.4rem] leading-[.98] font-semibold tracking-[-.065em] md:text-5xl">{project.title}</h3>
                    <p className="mt-1 text-sm text-paper/85 md:text-black/65">{project.category}</p>
                  </div>
                  <span className="grid size-11 shrink-0 place-items-center rounded-full border border-white/40 bg-white/10 backdrop-blur-md transition-colors group-hover:border-acid group-hover:bg-acid group-hover:text-ink md:border-black/25 md:bg-transparent md:backdrop-blur-none md:group-hover:border-ink md:group-hover:bg-ink md:group-hover:text-acid">
                    <ArrowUpRight aria-hidden="true" className="size-5" />
                  </span>
                </div>
              </Link>
              <div className="p-4 sm:p-5 md:mt-4 md:p-0">
                <p className="max-w-[49ch] text-sm leading-relaxed text-black/75">{project.description}</p>
                <ul aria-label="Technologies" className="mt-3 flex flex-wrap gap-2">
                  {project.technologies.map((technology) => <li key={technology} className="rounded-full border border-black/20 px-2.5 py-1 font-mono text-[10px]">{technology}</li>)}
                </ul>
                {project.liveUrl && <a href={project.liveUrl} className="mt-3 inline-flex min-h-11 items-center gap-2 text-sm underline md:min-h-0">View live project <ArrowUpRight aria-hidden="true" className="size-4" /></a>}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
