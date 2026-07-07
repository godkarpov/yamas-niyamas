"use client";

import AccordionSection from "@/components/AccordionSection";
import CutCard, { type NotchPosition } from "@/components/CutCard";
import RichBlocks from "@/components/RichBlocks";
import { categoryLabels, type Principle } from "@/data/principles";
import { useStoredState } from "@/lib/useStoredState";

type SectionKey =
  | "essence"
  | "mistakes"
  | "examples"
  | "controversial"
  | "questions"
  | "practice";

const SECTIONS: { key: SectionKey; title: string }[] = [
  { key: "essence", title: "Суть" },
  { key: "mistakes", title: "Частая ошибка" },
  { key: "examples", title: "Бытовые примеры" },
  { key: "controversial", title: "Спорные ситуации" },
  { key: "questions", title: "Вопросы для самопроверки" },
  { key: "practice", title: "Маленькая практика" },
];

type CardState = {
  open: boolean;
  sections: SectionKey[];
};

function SectionContent({
  principle,
  section,
}: {
  principle: Principle;
  section: SectionKey;
}) {
  switch (section) {
    case "essence":
      return <RichBlocks blocks={principle.essence} />;
    case "mistakes":
      return <RichBlocks blocks={principle.commonMistakes} />;
    case "examples":
      return (
        <RichBlocks blocks={[{ type: "list", items: principle.everydayExamples }]} />
      );
    case "controversial":
      return (
        <div className="space-y-4 text-sm leading-relaxed">
          {principle.controversialSituations.map((s) => (
            <div key={s.title}>
              <p className="font-bold">{s.title}</p>
              <p className="mt-1">{s.text}</p>
            </div>
          ))}
        </div>
      );
    case "questions":
      return (
        <RichBlocks
          blocks={[{ type: "olist", items: principle.selfCheckQuestions }]}
        />
      );
    case "practice":
      return <RichBlocks blocks={principle.practice} />;
  }
}

type PrincipleCardProps = {
  principle: Principle;
  notch: NotchPosition;
};

export default function PrincipleCard({ principle, notch }: PrincipleCardProps) {
  const [state, setState] = useStoredState<CardState>(
    `yn-card-${principle.slug}`,
    { open: false, sections: [] },
  );

  const bodyId = `card-${principle.slug}-body`;
  const bottomNotch = notch === "br" || notch === "bl";
  const topNotch = notch === "tr" || notch === "tl";

  const toggleCard = () =>
    setState((s) =>
      s.open
        ? { ...s, open: false }
        : // при первом раскрытии сразу открываем «Суть»
          { open: true, sections: s.sections.length ? s.sections : ["essence"] },
    );

  const toggleSection = (key: SectionKey) =>
    setState((s) => ({
      ...s,
      sections: s.sections.includes(key)
        ? s.sections.filter((k) => k !== key)
        : [...s.sections, key],
    }));

  return (
    <CutCard notch={notch} className="h-full">
      <article
        className={`flex h-full flex-col p-6 ${bottomNotch ? "pb-24" : ""}`}
      >
        <div
          className={`flex items-start ${
            notch === "tl" ? "justify-end pl-24" : "justify-start pr-24"
          }`}
        >
          <span
            aria-hidden
            className="inline-flex items-center rounded-full border border-line-surface px-3 py-1 font-display text-sm lowercase"
          >
            (&nbsp;{principle.letter}&nbsp;)
          </span>
        </div>

        <h3 className={topNotch ? "mt-8" : "mt-5"}>
          <button
            type="button"
            aria-expanded={state.open}
            aria-controls={bodyId}
            onClick={toggleCard}
            className="flex w-full items-start justify-between gap-3 text-left"
          >
            <span className="min-w-0">
              <span className="block font-display text-2xl font-semibold uppercase tracking-tight">
                {principle.name}
              </span>
              <span className="mt-1.5 block text-[11px] uppercase tracking-[0.14em] text-surface-muted">
                {principle.translation}
              </span>
            </span>
            <span
              aria-hidden
              className={`mt-1 font-display text-2xl leading-none transition-transform duration-200 ${
                state.open ? "rotate-45" : ""
              }`}
            >
              +
            </span>
          </button>
        </h3>

        <p className="mt-3 text-sm leading-relaxed">
          {principle.shortDescription}
        </p>

        <p className="mt-4 flex items-center gap-2 text-[10px] uppercase tracking-[0.18em] text-surface-muted">
          <span
            aria-hidden
            className={`h-1.5 w-1.5 rounded-full ${
              principle.category === "yama" ? "bg-accent" : "bg-surface-ink/50"
            }`}
          />
          {categoryLabels[principle.category]}
        </p>

        <div
          id={bodyId}
          inert={!state.open}
          className="grid transition-[grid-template-rows] duration-300 ease-out"
          style={{ gridTemplateRows: state.open ? "1fr" : "0fr" }}
        >
          <div className="overflow-hidden">
            <div className="mt-6">
              {SECTIONS.map(({ key, title }) => (
                <AccordionSection
                  key={key}
                  idBase={`card-${principle.slug}-${key}`}
                  title={title}
                  expanded={state.sections.includes(key)}
                  onToggle={() => toggleSection(key)}
                >
                  <SectionContent principle={principle} section={key} />
                </AccordionSection>
              ))}
            </div>
          </div>
        </div>
      </article>
    </CutCard>
  );
}
