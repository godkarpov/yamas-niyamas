import SectionHeading from "@/components/SectionHeading";
import { algorithmFinalQuestion, algorithmSteps } from "@/data/principles";

export default function AlgorithmSection() {
  return (
    <section id="algorithm" className="scroll-mt-24 border-t border-line py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading index="#05" title="Разобрать ситуацию" />
        <p className="mx-auto mb-14 max-w-2xl text-center text-base leading-relaxed text-muted">
          Универсальный алгоритм для спорной ситуации
        </p>
        <ol className="mx-auto max-w-3xl space-y-10 md:space-y-12">
          {algorithmSteps.map((step, i) => (
            <li key={step.title} className="flex items-start gap-5 md:gap-8">
              <span
                aria-hidden
                className="font-display text-5xl font-bold leading-none tracking-tight text-accent-ink md:text-6xl"
              >
                {String(i + 1).padStart(2, "0")}
              </span>
              <div className="pt-1 md:pt-2">
                <h3 className="font-display text-lg font-semibold uppercase tracking-tight md:text-xl">
                  {step.title}
                </h3>
                <p className="mt-1 max-w-prose text-sm leading-relaxed text-muted md:text-base">
                  {step.text}
                </p>
              </div>
            </li>
          ))}
        </ol>
        <blockquote className="mx-auto mt-20 max-w-3xl border-t border-line pt-12 text-center font-display text-xl font-medium leading-snug md:text-2xl">
          «{algorithmFinalQuestion}»
        </blockquote>
      </div>
    </section>
  );
}
