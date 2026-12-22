import { type ReactNode } from "react";
import { cn } from "./cn";

/** Centred column used by every page that is not the home page or a category. */
export function PageContainer({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "mx-auto flex w-full max-w-[1410px] flex-col gap-8 px-5 pt-10 sm:pt-[70px]",
        className
      )}
    >
      {children}
    </div>
  );
}

export function PageHeader({
  title,
  eyebrow,
  description,
  icon,
  actions,
  className,
}: {
  title: string;
  eyebrow?: string;
  description?: string;
  icon?: ReactNode;
  actions?: ReactNode;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "flex flex-col gap-5 border-b border-border pb-8 sm:flex-row sm:items-end sm:justify-between",
        className
      )}
    >
      <div className="flex gap-4">
        {icon ? (
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-border bg-card">
            {icon}
          </div>
        ) : null}
        <div>
          {eyebrow ? <p className="eyebrow eyebrow-dash mb-3">{eyebrow}</p> : null}
          <h1 className="page-title text-[34px] text-foreground sm:text-[44px]">{title}</h1>
          {description ? (
            <p className="mt-3 max-w-2xl text-[15px] leading-relaxed text-muted-foreground">
              {description}
            </p>
          ) : null}
        </div>
      </div>
      {actions ? <div className="flex shrink-0 items-center gap-2">{actions}</div> : null}
    </div>
  );
}
