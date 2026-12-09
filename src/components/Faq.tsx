import { homeAnswers } from "@/data/packages";
import type { Answer } from "@/data/services";
import { Eyebrow } from "./ui";

export function QuestionList({ answers }: { answers: readonly Answer[] }) {
  return (
    <dl className="divide-y divide-white/12 border-y border-white/12">
      {answers.map(([question, answer]) => (
        <div key={question} className="py-5 md:py-6">
          <dt className="text-lg leading-snug font-semibold tracking-[-.025em] md:text-xl">{question}</dt>
          <dd className="mt-2.5 max-w-[65ch] text-sm leading-relaxed text-muted md:text-base">{answer}</dd>
        </div>
      ))}
    </dl>
  );
}

export function Faq() {
  return (
    <section id="faq" className="border-y border-white/10 bg-[#100e16] py-16 md:py-28">
      <div className="shell grid gap-7 md:gap-10 lg:grid-cols-[.8fr_1fr] lg:gap-16">
        <div data-reveal>
          <div className="mb-3.5 text-acid md:mb-5"><Eyebrow>FAQ</Eyebrow></div>
          <h2 className="section-title max-w-[11ch] uppercase">Before we begin.</h2>
        </div>
        <QuestionList answers={homeAnswers} />
      </div>
    </section>
  );
}
