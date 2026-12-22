import { type ReactNode } from "react";
import { cn } from "./cn";

/** Eyebrow, title and fading hairline that open each block on the home page. */
export function SectionHeading({
  eyebrow,
  title,
  aside,
  className,
}: {
  eyebrow: string;
  title: string;
  aside?: ReactNode;
  className?: string;
}) {
  return (
    <div className={cn("mb-5", className)}>
      <div className="flex flex-wrap items-end justify-between gap-3 pb-3">
        <div>
          <p className="eyebrow eyebrow-dash">{eyebrow}</p>
          <h2 className="section-title mt-1 text-foreground">{title}</h2>
        </div>
        {aside}
      </div>
      <div className="rule-fade" />
    </div>
  );
}

export function EmptyState({
  title,
  description,
  action,
  className,
}: {
  title: string;
  description?: string;
  action?: ReactNode;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "tile flex flex-col items-center justify-center px-6 py-16 text-center",
        className
      )}
    >
      <p className="font-display text-xl font-semibold">{title}</p>
      {description ? (
        <p className="mt-2 max-w-md text-sm text-muted-foreground">{description}</p>
      ) : null}
      {action ? <div className="mt-6">{action}</div> : null}
    </div>
  );
}
