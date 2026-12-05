import type { LegalBlock } from "@/data/types";

export function LegalDocument({ title, blocks }: { title: string; blocks: LegalBlock[] }) {
  return (
    <article className="bg-background px-6 py-20 text-foreground sm:px-10 sm:py-28">
      <div className="mx-auto max-w-3xl">
        <h1 className="font-display-trophy text-center text-4xl leading-tight text-foreground sm:text-5xl lg:text-6xl">
          {title}
        </h1>
        <div className="mt-14 space-y-5 text-sm leading-relaxed text-foreground/90 sm:text-[15px] sm:leading-7">
          {blocks.map((block, idx) => {
            if ("items" in block) {
              const ListTag = block.type === "ol" ? "ol" : "ul";
              return (
                <ListTag
                  key={idx}
                  className={`${block.type === "ol" ? "list-decimal" : "list-disc"} space-y-2 pl-6`}
                >
                  {block.items.map((item, j) => (
                    <li key={j}>{item}</li>
                  ))}
                </ListTag>
              );
            }
            if (block.type === "h2" || block.type === "h3") {
              return (
                <h2 key={idx} className="pt-4 text-base font-bold text-foreground sm:text-lg">
                  {block.text}
                </h2>
              );
            }
            if (block.type === "strong-p") {
              return (
                <p key={idx} className="font-bold text-foreground">
                  {block.text}
                </p>
              );
            }
            return <p key={idx}>{block.text}</p>;
          })}
        </div>
      </div>
    </article>
  );
}