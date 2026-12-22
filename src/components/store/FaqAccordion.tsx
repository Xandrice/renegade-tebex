"use client";

import { useId, useState } from "react";
import { cn } from "@/components/ui/cn";

export function FaqAccordion({
  items,
  className,
}: {
  items: { question: string; answer: string }[];
  className?: string;
}) {
  const baseId = useId();
  const [open, setOpen] = useState<number | null>(null);

  return (
    <div className={cn("space-y-[15px]", className)}>
      {items.map((item, i) => {
        const isOpen = open === i;
        const panelId = `${baseId}-${i}`;
        return (
          <div
            key={item.question}
            className={cn(
              "tile group rounded-xl hover:border-primary/40",
              isOpen && "border-primary/40 bg-primary/5"
            )}
          >
            <h3>
              <button
                type="button"
                onClick={() => setOpen(isOpen ? null : i)}
                aria-expanded={isOpen}
                aria-controls={panelId}
                className="flex min-h-14 w-full items-center gap-3.5 rounded-xl px-4 py-3 text-left"
              >
                <span className="font-display text-[13px] font-bold tabular-nums text-accent-text">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span
                  className={cn(
                    "text-[15px] font-semibold transition-colors group-hover:text-foreground",
                    isOpen ? "text-foreground" : "text-muted-foreground"
                  )}
                >
                  {item.question}
                </span>
              </button>
            </h3>
            <div
              id={panelId}
              inert={!isOpen}
              className={cn(
                "grid transition-[grid-template-rows,opacity] duration-200",
                isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
              )}
            >
              <p className="overflow-hidden px-4 text-[13px] leading-[19px] text-muted-foreground">
                <span className="block pb-4">{item.answer}</span>
              </p>
            </div>
          </div>
        );
      })}
    </div>
  );
}
