"use client";

export type CategoryValue = "all" | "yama" | "niyama";

const OPTIONS: { value: CategoryValue; label: string }[] = [
  { value: "yama", label: "Ямы" },
  { value: "niyama", label: "Ниямы" },
  { value: "all", label: "Все" },
];

type CategoryFilterProps = {
  value: CategoryValue;
  onChange: (value: CategoryValue) => void;
};

export default function CategoryFilter({ value, onChange }: CategoryFilterProps) {
  return (
    <div
      role="group"
      aria-label="Фильтр принципов по категории"
      className="mb-10 flex flex-wrap items-center justify-center gap-2 md:mb-14"
    >
      {OPTIONS.map((option) => {
        const active = option.value === value;
        return (
          <button
            key={option.value}
            type="button"
            aria-pressed={active}
            onClick={() => onChange(option.value)}
            className={`rounded-full border px-5 py-2 text-xs font-semibold uppercase tracking-[0.14em] transition-colors duration-200 ${
              active
                ? "border-accent bg-accent text-[#141414]"
                : "border-line text-muted hover:border-ink/40 hover:text-ink"
            }`}
          >
            {option.label}
          </button>
        );
      })}
    </div>
  );
}
