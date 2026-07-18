import { intro } from "@/data/principles";

export default function Hero() {
  return (
    <>
      <section className="px-4 pb-24 pt-20 text-center sm:px-6 md:pb-32 md:pt-28">
        <p
          aria-hidden
          className="mb-4 text-xs uppercase tracking-[0.3em] text-muted"
        >
          #01
        </p>
        {/* Двухстрочный лок-ап: кегли строк подогнаны так, чтобы обе строки
            заполняли одну и ту же ширину (cqw — от ширины контейнера) */}
        <div className="mx-auto max-w-4xl [container-type:inline-size]">
          <h1 className="font-display font-bold uppercase tracking-tight">
            <span className="block whitespace-nowrap text-[9.53cqw] leading-[1.05]">
              Десять принципов
            </span>
            <span className="block whitespace-nowrap text-[5.72cqw] leading-[1.35]">
              внутренней и&nbsp;внешней ясности
            </span>
          </h1>
        </div>
        <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-muted md:text-lg">
          {intro.lead}
        </p>
        <div className="mx-auto mt-10 flex max-w-md flex-col items-center justify-center gap-4 sm:max-w-none sm:flex-row sm:gap-8">
          <a
            href="#principles"
            className="w-full rounded-full bg-accent px-8 py-3.5 text-center text-xs font-semibold uppercase tracking-[0.16em] text-[#141414] transition-colors duration-200 hover:bg-[#dd4b1a] sm:w-auto"
          >
            Исследовать принципы
          </a>
          <a
            href="#daily-question"
            className="group inline-flex items-center gap-2 py-3.5 text-xs font-semibold uppercase tracking-[0.16em] text-muted transition-colors duration-200 hover:text-ink"
          >
            Случайный вопрос
            <span
              aria-hidden
              className="inline-block transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
            >
              ↗
            </span>
          </a>
        </div>
      </section>

      <section aria-labelledby="about-heading" className="border-t border-line py-24 md:py-32">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="mb-12 text-center md:mb-16">
            <p
              aria-hidden
              className="mb-3 text-xs uppercase tracking-[0.3em] text-muted"
            >
              #02
            </p>
            <h2
              id="about-heading"
              className="font-display text-3xl font-semibold uppercase tracking-tight sm:text-4xl md:text-5xl"
            >
              О принципах
            </h2>
          </div>

          <div className="mx-auto grid max-w-4xl gap-5 md:grid-cols-2">
            <div className="rounded-3xl border border-line p-6">
              <p className="mb-3 flex items-center gap-2 text-[10px] uppercase tracking-[0.18em] text-muted">
                <span aria-hidden className="h-1.5 w-1.5 rounded-full bg-accent" />
                Отношения с миром
              </p>
              <p className="text-sm leading-relaxed md:text-base">
                <strong className="font-semibold">Ямы</strong>{" "}
                {intro.yamas.replace(/^Ямы\s/, "")}
              </p>
            </div>
            <div className="rounded-3xl border border-line p-6">
              <p className="mb-3 flex items-center gap-2 text-[10px] uppercase tracking-[0.18em] text-muted">
                <span aria-hidden className="h-1.5 w-1.5 rounded-full bg-ink/50" />
                Внутренняя практика
              </p>
              <p className="text-sm leading-relaxed md:text-base">
                <strong className="font-semibold">Ниямы</strong>{" "}
                {intro.niyamas.replace(/^Ниямы\s/, "")}
              </p>
            </div>
          </div>

          <p className="mx-auto mt-12 max-w-2xl text-center text-base leading-relaxed text-muted md:text-lg">
            {intro.framing}
          </p>

          <figure className="mx-auto mt-12 max-w-3xl text-center">
            <figcaption className="mb-4 text-xs uppercase tracking-[0.24em] text-muted">
              {intro.mainQuestionLabel}
            </figcaption>
            <blockquote className="font-display text-xl font-medium leading-snug md:text-2xl">
              «{intro.mainQuestion}»
            </blockquote>
          </figure>
        </div>
      </section>
    </>
  );
}
