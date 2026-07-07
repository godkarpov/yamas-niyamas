import type { Block } from "@/data/principles";

/** Рендер контентных блоков (абзацы, списки, цитаты) внутри светлой карточки. */
export default function RichBlocks({ blocks }: { blocks: Block[] }) {
  return (
    <div className="space-y-3 text-sm leading-relaxed">
      {blocks.map((block, i) => {
        switch (block.type) {
          case "p":
            return <p key={i}>{block.text}</p>;
          case "quote":
            return (
              <blockquote
                key={i}
                className="border-l-2 border-accent pl-3 font-medium"
              >
                {block.text}
              </blockquote>
            );
          case "list":
            return (
              <ul key={i} className="space-y-2">
                {block.items.map((item, j) => (
                  <li key={j} className="flex gap-2.5">
                    <span
                      aria-hidden
                      className="mt-[7px] h-1.5 w-1.5 shrink-0 rounded-full bg-accent"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            );
          case "olist":
            return (
              <ol key={i} className="space-y-2">
                {block.items.map((item, j) => (
                  <li key={j} className="flex gap-2.5">
                    <span
                      aria-hidden
                      className="w-5 shrink-0 font-display font-semibold text-accent-surface"
                    >
                      {j + 1}
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ol>
            );
        }
      })}
    </div>
  );
}
