const NAV = [
  { href: "#principles", label: "Принципы" },
  { href: "#conflicts", label: "Конфликты" },
  { href: "#algorithm", label: "Алгоритм" },
  { href: "#daily-question", label: "Вопрос дня" },
];

const CATEGORIES = [
  { href: "#principles", label: "Пять ям" },
  { href: "#principles", label: "Пять ниям" },
];

export default function Footer() {
  return (
    <footer className="bg-accent text-[#141414]">
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 md:py-20">
        <a href="#principles" className="group block">
          <span className="block font-display text-[clamp(3rem,13vw,9rem)] font-bold leading-none tracking-tight">
            К практике{" "}
            <span
              aria-hidden
              className="inline-block transition-transform duration-200 group-hover:translate-x-2"
            >
              →
            </span>
          </span>
        </a>

        <div className="mt-16 grid gap-10 border-t border-[#141414]/25 pt-10 sm:grid-cols-3 md:mt-20">
          <p className="font-display text-sm font-semibold uppercase tracking-[0.22em]">
            Ямы&nbsp;·&nbsp;Ниямы
          </p>
          <nav aria-label="Разделы">
            <p className="mb-3 text-[10px] font-semibold uppercase tracking-[0.18em] opacity-70">
              Разделы
            </p>
            <ul className="space-y-2">
              {NAV.map((item) => (
                <li key={item.label}>
                  <a
                    href={item.href}
                    className="text-xs font-semibold uppercase tracking-[0.14em] underline-offset-4 hover:underline"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <nav aria-label="Категории">
            <p className="mb-3 text-[10px] font-semibold uppercase tracking-[0.18em] opacity-70">
              Категории
            </p>
            <ul className="space-y-2">
              {CATEGORIES.map((item) => (
                <li key={item.label}>
                  <a
                    href={item.href}
                    className="text-xs font-semibold uppercase tracking-[0.14em] underline-offset-4 hover:underline"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <p className="mt-12 text-[11px] uppercase tracking-[0.14em] opacity-70">
          Ямы и ниямы — практический путеводитель
        </p>
      </div>
    </footer>
  );
}
