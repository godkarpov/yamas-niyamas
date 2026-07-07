"use client";

import { useCallback, useSyncExternalStore } from "react";

/*
 * Тема хранится как класс на <html> (его выставляет инлайн-скрипт в <head>
 * до гидрации). Компонент читает её как внешний стор: серверный снапшот —
 * тёмная тема, реальное значение подхватывается сразу после гидрации.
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
      className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-line text-ink transition-colors duration-200 hover:border-ink/40"
    >
      {light ? (
        <svg
          aria-hidden
          width="16"
          height="16"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
        >
          <path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8Z" />
        </svg>
      ) : (
        <svg
          aria-hidden
          width="16"
          height="16"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
        >
          <circle cx="12" cy="12" r="4" />
          <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
        </svg>
      )}
    </button>
  );
}
