import { Minus, Plus } from "lucide-react";
import { homeAnswers } from "@/data/packages";
import type { Answer } from "@/data/services";
import { Eyebrow } from "./ui";

export function QuestionList({ answers, name = "faq" }: { answers: readonly Answer[]; name?: string }) {
  return (
    <div className="divide-y divide-white/12 border-y border-white/12">
      {answers.map(([question, answer], index) => (
        <details key={question} name={name} open={index === 0} className="group">
          <summary className="flex cursor-pointer list-none items-start justify-between gap-4 py-5 text-lg leading-snug font-semibold tracking-[-.025em] focus-visible:outline-offset-4 md:py-6 md:text-xl [&::-webkit-details-marker]:hidden">
            {question}
            <span aria-hidden="true" className="mt-0.5 grid size-7 shrink-0 place-items-center rounded-full border border-white/20 text-acid transition-colors group-open:border-acid/50 group-open:bg-acid group-open:text-ink">
              <Plus className="size-4 group-open:hidden" />
              <Minus className="hidden size-4 group-open:block" />
            </span>
          </summary>
          <p className="-mt-1 max-w-[65ch] pr-11 pb-5 text-sm leading-relaxed text-muted md:pb-6 md:text-base">{answer}</p>
        </details>
      ))}
    </div>
  );
}

export function Faq() {
  return (
    <section id="faq" className="border-y border-white/10 bg-[#100e16] py-16 md:py-28">
      <div className="shell grid gap-7 md:gap-10 lg:grid-cols-[.8fr_1fr] lg:gap-16">
        <div data-reveal className="lg:sticky lg:top-[calc(var(--header-height)+2.5rem)] lg:self-start">
          <div className="mb-3.5 text-acid md:mb-5"><Eyebrow>FAQ</Eyebrow></div>
          <h2 className="section-title max-w-[11ch] uppercase">Before we begin.</h2>
        </div>
        <QuestionList answers={homeAnswers} />
      </div>
    </section>
  );
}
