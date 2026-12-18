export interface FaqItemData {
  question: string;
  answer: string;
}

export function FaqAccordion({ items }: { items: readonly FaqItemData[] }) {
  return (
    <div className="flex flex-col gap-4">
      {items.map((item, idx) => (
        <details
          key={item.question}
          open={idx === 0}
          className="group border border-border rounded-2xl bg-card/80 backdrop-blur-xl transition-colors duration-200 hover:border-primary/40"
        >
          <summary className="flex w-full items-center justify-between gap-4 p-6 text-left cursor-pointer list-none min-h-[56px] [&::-webkit-details-marker]:hidden">
            <h3 className="text-base font-semibold text-foreground leading-snug">
              {item.question}
            </h3>
            <span
              aria-hidden="true"
              className="text-muted-foreground font-mono text-lg leading-none shrink-0 transition-transform duration-200 group-open:rotate-45"
            >
              +
            </span>
          </summary>
          <div className="px-6 pb-6 pt-0">
            <p className="text-sm sm:text-base leading-relaxed text-muted-foreground">
              {item.answer}
            </p>
          </div>
        </details>
      ))}
    </div>
  );
}
