"use client";

import type { ReactNode } from "react";

type AccordionSectionProps = {
  idBase: string;
  title: string;
  expanded: boolean;
  onToggle: () => void;
  children: ReactNode;
};

export default function AccordionSection({
  idBase,
  title,
  expanded,
  onToggle,
  children,
}: AccordionSectionProps) {
  const buttonId = `${idBase}-button`;
  const panelId = `${idBase}-panel`;

  return (
    <div className="border-t border-line-surface first:border-t-0">
      <h4>
        <button
          type="button"
          id={buttonId}
          aria-expanded={expanded}
          aria-controls={panelId}
          onClick={onToggle}
          className="flex w-full items-center justify-between gap-3 py-3 text-left text-[11px] font-semibold uppercase tracking-[0.16em]"
        >
          {title}
          <span
            aria-hidden
            className={`text-base leading-none transition-transform duration-200 ${
              expanded ? "rotate-45" : ""
            }`}
          >
            +
          </span>
        </button>
      </h4>
      <div
        id={panelId}
        role="region"
        aria-labelledby={buttonId}
        inert={!expanded}
        className="grid transition-[grid-template-rows] duration-300 ease-out"
        style={{ gridTemplateRows: expanded ? "1fr" : "0fr" }}
      >
        <div className="overflow-hidden">
          <div className="pb-4 pr-1">{children}</div>
        </div>
      </div>
    </div>
  );
}
