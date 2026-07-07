/**
 * Генерирует статичную og-картинку (public/og.png, 1200×630) в стиле сайта:
 * тёмный фон, кремовый заголовок капсом, оранжевый акцент, карточка со срезом.
 * Запуск: node scripts/generate-og.mjs
 */
import sharp from "sharp";
import { fileURLToPath } from "node:url";
import path from "node:path";

const out = path.join(
  path.dirname(fileURLToPath(import.meta.url)),
  "..",
  "public",
  "og.png",
);

const svg = `
<svg width="1200" height="630" viewBox="0 0 1200 630" xmlns="http://www.w3.org/2000/svg">
  <rect width="1200" height="630" fill="#0E0E0E"/>

  <!-- мини-CutCard в правом верхнем углу -->
  <g transform="translate(950 70)">
    <path d="M 24 0 L 78 0 A 14 14 0 0 1 92 14 L 92 24 A 14 14 0 0 0 106 38 L 136 38 A 14 14 0 0 1 150 52 L 150 96 A 24 24 0 0 1 126 120 L 24 120 A 24 24 0 0 1 0 96 L 0 24 A 24 24 0 0 1 24 0 Z"
      fill="#F1EDE6"/>
    <circle cx="136" cy="12" r="7" fill="#E8501E"/>
    <text x="26" y="82" font-family="Helvetica Neue, Helvetica, Arial, sans-serif"
      font-size="34" font-weight="700" fill="#141414">( а )</text>
  </g>

  <text x="96" y="120" font-family="Helvetica Neue, Helvetica, Arial, sans-serif"
    font-size="26" font-weight="600" letter-spacing="8" fill="#F1EDE6" opacity="0.62">#01 — ЯМЫ И НИЯМЫ</text>

  <g font-family="Helvetica Neue, Helvetica, Arial, sans-serif" font-weight="800" font-size="88"
     fill="#F1EDE6" letter-spacing="0">
    <text x="90" y="310">ДЕСЯТЬ ПРИНЦИПОВ</text>
    <text x="90" y="408">ВНУТРЕННЕЙ</text>
    <text x="90" y="506">И ВНЕШНЕЙ ЯСНОСТИ</text>
  </g>

  <rect x="90" y="556" width="270" height="8" fill="#E8501E"/>
  <text x="380" y="566" font-family="Helvetica Neue, Helvetica, Arial, sans-serif"
    font-size="24" font-weight="600" letter-spacing="6" fill="#E8501E">ПРАКТИЧЕСКИЙ ПУТЕВОДИТЕЛЬ</text>
</svg>`;

await sharp(Buffer.from(svg)).png().toFile(out);
console.log("og.png written:", out);
