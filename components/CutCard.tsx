import type { CSSProperties, ReactNode } from "react";

export type NotchPosition = "tr" | "tl" | "br" | "bl" | "none";

/*
 * CutCard — кремовая карточка со «срезом-вкладкой» в одном углу:
 * вырез с вогнутым скруглением и маленькой точкой рядом (референс —
 * Apptronik Apollo). Форма собирается CSS-маской из трёх слоёв:
 * фиксированный SVG-тайл с вырезом в углу + два прямоугольника на остальное.
 * Тайл имеет фиксированный размер в px, поэтому кривые не искажаются
 * при любых размерах карточки.
 */

const TILE_W = 120;
const TILE_H = 80;

// Вырез: стенка на x=36 (ширина выреза 84), глубина 56, скругления 16.
// Выпуклые дуги на входах в вырез, вогнутая — во внутреннем углу.
const TILE_PATH =
  "M0 0 L20 0 A16 16 0 0 1 36 16 L36 40 A16 16 0 0 0 52 56 L104 56 A16 16 0 0 1 120 72 L120 80 L0 80 Z";

function tileUrl(transform?: string): string {
  const path = `<path d='${TILE_PATH}'/>`;
  const body = transform ? `<g transform='${transform}'>${path}</g>` : path;
  const svg = `<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 ${TILE_W} ${TILE_H}'>${body}</svg>`;
  return `url("data:image/svg+xml,${encodeURIComponent(svg)}")`;
}

const RECT = "linear-gradient(#000,#000)";

function maskStyle(notch: Exclude<NotchPosition, "none">): CSSProperties {
  const tiles: Record<typeof notch, string> = {
    tr: tileUrl(),
    tl: tileUrl(`translate(${TILE_W} 0) scale(-1 1)`),
    br: tileUrl(`translate(0 ${TILE_H}) scale(1 -1)`),
    bl: tileUrl(`translate(${TILE_W} ${TILE_H}) scale(-1 -1)`),
  };
  const vertical = notch[0] === "t" ? "top" : "bottom";
  const horizontal = notch[1] === "r" ? "right" : "left";
  const oppositeH = horizontal === "right" ? "left" : "right";
  const oppositeV = vertical === "top" ? "bottom" : "top";

  const image = `${tiles[notch]}, ${RECT}, ${RECT}`;
  const position = `${horizontal} ${vertical}, ${oppositeH} ${vertical}, left ${oppositeV}`;
  const size = `${TILE_W}px ${TILE_H}px, calc(100% - ${TILE_W}px) ${TILE_H}px, 100% calc(100% - ${TILE_H}px)`;

  return {
    maskImage: image,
    maskPosition: position,
    maskSize: size,
    maskRepeat: "no-repeat",
    WebkitMaskImage: image,
    WebkitMaskPosition: position,
    WebkitMaskSize: size,
    WebkitMaskRepeat: "no-repeat",
  };
}

const dotPosition: Record<Exclude<NotchPosition, "none">, string> = {
  tr: "right-4 top-5",
  tl: "left-4 top-5",
  br: "right-4 bottom-5",
  bl: "left-4 bottom-5",
};

type CutCardProps = {
  notch?: NotchPosition;
  tone?: "surface" | "accent";
  className?: string;
  children: ReactNode;
};

export default function CutCard({
  notch = "tr",
  tone = "surface",
  className = "",
  children,
}: CutCardProps) {
  const toneClass =
    tone === "accent"
      ? "bg-accent text-[#141414]"
      : "bg-surface text-surface-ink";
  const dotClass = tone === "accent" ? "bg-accent" : "bg-surface";

  return (
    <div
      className={`relative ${tone === "surface" ? "cut-outline" : ""} ${className}`}
    >
      <div
        className={`h-full rounded-3xl ${toneClass}`}
        style={notch === "none" ? undefined : maskStyle(notch)}
      >
        {children}
      </div>
      {notch !== "none" && (
        <span
          aria-hidden
          className={`absolute h-2.5 w-2.5 rounded-full ${dotClass} ${dotPosition[notch]}`}
        />
      )}
    </div>
  );
}
