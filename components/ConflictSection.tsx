import SectionHeading from "@/components/SectionHeading";
import { conflicts } from "@/data/principles";

/**
 * Блок конфликтов в духе таймлайна из референса: крупные ключевые слова,
 * мелкие аннотации в квадратных скобках, чередование выравнивания.
 */
export default function ConflictSection() {
  return (
    <section id="conflicts" className="scroll-mt-24 border-t border-line py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading index="#04" title="Когда принципы конфликтуют" />
        <ol className="space-y-20 md:space-y-24">
          {conflicts.map((conflict, i) => {
            const right = i % 2 === 1;
            return (
              <li
                key={conflict.slug}
                className={`md:w-4/5 ${right ? "md:ml-auto md:text-right" : ""}`}
              >
                <p
                  aria-hidden
                  className="mb-3 text-xs uppercase tracking-[0.24em] text-accent-ink"
                >
                  [ 0{i + 1} ]
                </p>
                <h3 className="hyphens-auto font-display text-2xl font-bold uppercase leading-[1.05] tracking-tight sm:text-4xl md:text-5xl">
                  {conflict.title}
                </h3>
                <div
                  className={`mt-5 space-y-2 ${right ? "md:ml-auto" : ""} max-w-xl`}
                >
                  {conflict.lines.map((line, j) => (
                    <p
                      key={j}
                      className="text-xs uppercase leading-relaxed tracking-[0.08em] text-muted"
                    >
                      <span aria-hidden>[&nbsp;</span>
                      {line}
                      <span aria-hidden>&nbsp;]</span>
                    </p>
                  ))}
                </div>
                {conflict.quote && (
                  <blockquote
                    className={`mt-6 max-w-xl font-display text-lg font-medium leading-snug md:text-xl ${
                      right ? "md:ml-auto" : ""
                    }`}
                  >
                    «{conflict.quote}»
                  </blockquote>
                )}
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
