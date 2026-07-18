"use client";

import { useState } from "react";
import CategoryFilter, { type CategoryValue } from "@/components/CategoryFilter";
import CutCard, { type NotchPosition } from "@/components/CutCard";
import PrincipleCard from "@/components/PrincipleCard";
import SectionHeading from "@/components/SectionHeading";
import { principles } from "@/data/principles";

// Позиции выреза чередуются, чтобы сетка не выглядела штампованной.
const NOTCH_PATTERN: NotchPosition[] = [
  "tr",
  "tl",
  "tr",
  "tl",
  "br",
  "tr",
  "tl",
  "tr",
  "tl",
  "bl",
];

/** Оранжевая акцентная карточка: скроллит к «Вопросу дня» и обновляет вопрос. */
function RandomQuestionCard() {
  return (
    <CutCard notch="none" tone="accent" className="h-full min-h-52">
      <a
        href="#daily-question"
        onClick={() => window.dispatchEvent(new Event("yn:regen-question"))}
        className="group flex h-full flex-col justify-between rounded-3xl p-6"
      >
        <span className="text-[10px] font-semibold uppercase tracking-[0.18em]">
          Вопрос дня
        </span>
        <span className="font-display text-2xl font-semibold uppercase tracking-tight">
          Случайный вопрос{" "}
          <span
            aria-hidden
            className="inline-block transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
          >
            ↗
          </span>
        </span>
      </a>
    </CutCard>
  );
}

export default function PrincipleGrid() {
  const [category, setCategory] = useState<CategoryValue>("all");

  const visible = principles.filter(
    (p) => category === "all" || p.category === category,
  );
  // Место оранжевой карточки: в середине сетки, а не болтается в конце.
  const accentAt = category === "all" ? 7 : 4;

  const cells = visible.map((p) => (
    <li key={p.slug}>
      <PrincipleCard principle={p} notch={NOTCH_PATTERN[p.index - 1]} />
    </li>
  ));
  cells.splice(
    Math.min(accentAt, cells.length),
    0,
    <li key="random-question">
      <RandomQuestionCard />
    </li>,
  );

  return (
    <section id="principles" className="scroll-mt-24 py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading index="#03" title="Десять принципов" />
        <CategoryFilter value={category} onChange={setCategory} />
        <ul className="grid grid-cols-1 items-start gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {cells}
        </ul>
      </div>
    </section>
  );
}
