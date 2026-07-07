import ThemeToggle from "@/components/ThemeToggle";

const NAV = [
  { href: "#principles", label: "Принципы" },
  { href: "#conflicts", label: "Конфликты" },
  { href: "#algorithm", label: "Алгоритм" },
  { href: "#daily-question", label: "Вопрос дня" },
];

export default function Header() {
  return (
    <header className="sticky top-0 z-20 border-b border-line bg-bg">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-30 focus:rounded-full focus:bg-accent focus:px-4 focus:py-2 focus:text-xs focus:font-semibold focus:uppercase focus:text-[#141414]"
      >
        К содержимому
      </a>
      <div className="mx-auto flex h-14 max-w-6xl items-center justify-between px-4 sm:px-6">
        <a
          href="#top"
          className="font-display text-sm font-semibold uppercase tracking-[0.22em]"
        >
          Ямы&nbsp;·&nbsp;Ниямы
        </a>
        <nav aria-label="Разделы страницы" className="hidden md:block">
          <ul className="flex items-center gap-6">
            {NAV.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  className="text-[11px] uppercase tracking-[0.16em] text-muted transition-colors duration-200 hover:text-ink"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <ThemeToggle />
      </div>
    </header>
  );
}
