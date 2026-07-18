"use client";

import { useCallback, useSyncExternalStore } from "react";

/*
 * Тема хранится как класс на <html> (его выставляет инлайн-скрипт в <head>
 * до гидрации). Компонент читает её как внешний стор: серверный снапшот —
 * тёмная тема, реальное значение подхватывается сразу после гидрации.
 *
 * Вместо стокового тумблера «солнце/луна» — текстовый пилл в духе
 * литер карточек: показывает текущую тему, клик переключает.
 */

const THEME_EVENT = "yn:theme";

function subscribe(onChange: () => void) {
  window.addEventListener(THEME_EVENT, onChange);
  return () => window.removeEventListener(THEME_EVENT, onChange);
}

function isLight(): boolean {
  return document.documentElement.classList.contains("light");
}

export default function ThemeToggle() {
  const light = useSyncExternalStore(subscribe, isLight, () => false);

  const toggle = useCallback(() => {
    const next = !isLight();
    document.documentElement.classList.toggle("light", next);
    try {
      window.localStorage.setItem("yn-theme", next ? "light" : "dark");
    } catch {
      // storage недоступен — тема просто не сохранится
    }
    window.dispatchEvent(new Event(THEME_EVENT));
  }, []);

  return (
    <button
      type="button"
      onClick={toggle}
      aria-pressed={light}
      aria-label={
        light ? "Переключить на тёмную тему" : "Переключить на светлую тему"
      }
      className="inline-flex items-center rounded-full border border-line px-3.5 py-1.5 font-display text-xs lowercase text-ink transition-colors duration-200 hover:border-ink/40"
    >
      (&nbsp;{light ? "свет" : "тьма"}&nbsp;)
    </button>
  );
}
