"use client";

import { useCallback, useEffect, useState, useSyncExternalStore } from "react";
import SectionHeading from "@/components/SectionHeading";
import { questionPool } from "@/data/principles";

const emptySubscribe = () => () => {};

export default function DailyQuestion() {
  // Случайный стартовый вопрос выбирается на клиенте; в статическом HTML
  // (и в первом рендере при гидрации) показывается первый вопрос пула.
  const hydrated = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false,
  );
  const [index, setIndex] = useState(() =>
    Math.floor(Math.random() * questionPool.length),
  );

  // Один и тот же вопрос не должен выпадать два раза подряд.
  const regenerate = useCallback(() => {
    setIndex((prev) => {
      if (questionPool.length < 2) return prev;
      let next = prev;
      while (next === prev) {
        next = Math.floor(Math.random() * questionPool.length);
      }
      return next;
    });
  }, []);

  useEffect(() => {
    window.addEventListener("yn:regen-question", regenerate);
    return () => window.removeEventListener("yn:regen-question", regenerate);
  }, [regenerate]);

  const item = hydrated ? questionPool[index] : questionPool[0];

  return (
    <section
      id="daily-question"
      className="scroll-mt-24 border-t border-line py-24 md:py-32"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading index="#06" title="Вопрос дня" />
        <div className="mx-auto max-w-2xl text-center">
          <div aria-live="polite">
            <p className="mb-4 text-xs uppercase tracking-[0.24em] text-accent-ink">
              {item.principleName}
            </p>
            <blockquote className="min-h-28 font-display text-2xl font-medium leading-snug md:text-3xl">
              «{item.question}»
            </blockquote>
          </div>
          <button
            type="button"
            onClick={regenerate}
            className="mt-10 w-full rounded-2xl bg-accent px-6 py-4 text-xs font-semibold uppercase tracking-[0.2em] text-[#141414] transition-colors duration-200 hover:bg-[#dd4b1a]"
          >
            Ещё вопрос
          </button>
        </div>
      </div>
    </section>
  );
}
