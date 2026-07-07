"use client";

import { useCallback, useRef, useSyncExternalStore } from "react";

/*
 * useState с сохранением в localStorage, построенный на useSyncExternalStore:
 * при статическом экспорте первый клиентский рендер обязан совпасть с HTML,
 * поэтому серверный снапшот — всегда initial, а значение из localStorage
 * подхватывается сразу после гидрации.
 */

// Кэш снапшотов: getSnapshot обязан возвращать стабильную ссылку,
// пока сырое значение в localStorage не изменилось.
const snapshots = new Map<string, { raw: string | null; value: unknown }>();

function eventName(key: string): string {
  return `yn-store:${key}`;
}

function readSnapshot<T>(key: string, initial: T): T {
  let raw: string | null = null;
  try {
    raw = window.localStorage.getItem(key);
  } catch {
    // storage недоступен (private mode) — живём на значении из кэша
  }
  const cached = snapshots.get(key);
  if (cached && cached.raw === raw) {
    return cached.value as T;
  }
  let value = initial;
  if (raw !== null) {
    try {
      value = JSON.parse(raw) as T;
    } catch {
      value = initial;
    }
  }
  snapshots.set(key, { raw, value });
  return value;
}

export function useStoredState<T>(
  key: string,
  initial: T,
): [T, (update: React.SetStateAction<T>) => void] {
  const initialRef = useRef(initial);

  const subscribe = useCallback(
    (onChange: () => void) => {
      const name = eventName(key);
      window.addEventListener(name, onChange);
      // синхронизация с другими вкладками
      window.addEventListener("storage", onChange);
      return () => {
        window.removeEventListener(name, onChange);
        window.removeEventListener("storage", onChange);
      };
    },
    [key],
  );

  const value = useSyncExternalStore(
    subscribe,
    () => readSnapshot(key, initialRef.current),
    () => initialRef.current,
  );

  const setValue = useCallback(
    (update: React.SetStateAction<T>) => {
      const current = readSnapshot(key, initialRef.current);
      const next =
        typeof update === "function"
          ? (update as (prev: T) => T)(current)
          : update;
      const raw = JSON.stringify(next);
      try {
        window.localStorage.setItem(key, raw);
      } catch {
        // не сохранится между визитами, но в рамках сессии значение живёт в кэше
      }
      snapshots.set(key, { raw, value: next });
      window.dispatchEvent(new Event(eventName(key)));
    },
    [key],
  );

  return [value, setValue];
}
