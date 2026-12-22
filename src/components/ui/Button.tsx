import { forwardRef, type ButtonHTMLAttributes } from "react";
import { cn } from "./cn";

type Variant =
  | "solid"
  | "primary"
  | "secondary"
  | "ghost"
  | "outline"
  | "danger"
  | "success"
  | "pill"
  | "gta";
type Size = "xs" | "sm" | "md" | "lg" | "xl" | "icon";

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant;
  size?: Size;
  loading?: boolean;
}

const PRIMARY =
  "bg-primary text-primary-foreground border-primary hover:bg-primary-hover hover:border-primary-hover active:bg-primary-press active:border-primary-press font-semibold";

const VARIANTS: Record<Variant, string> = {
  solid:
    "bg-solid text-solid-foreground border-solid hover:bg-solid-hover hover:border-solid-hover font-bold uppercase tracking-[0.06em]",
  primary: PRIMARY,
  secondary: "bg-elevated text-foreground border-border-strong hover:border-primary",
  outline:
    "bg-card text-foreground border-border-strong hover:border-primary/60 hover:bg-primary/8",
  ghost:
    "bg-transparent text-muted-foreground border-transparent hover:bg-muted hover:text-foreground",
  danger: "bg-danger/10 text-danger border-danger/30 hover:bg-danger/15 hover:border-danger/40",
  success:
    "bg-success/10 text-success border-success/30 hover:bg-success/15 hover:border-success/40",
  pill: PRIMARY,
  gta: PRIMARY,
};

const SIZES: Record<Size, string> = {
  xs: "h-[30px] rounded-md px-2.5 text-xs gap-1.5",
  sm: "h-[38px] rounded-md px-3.5 text-[13px] gap-2",
  md: "h-11 rounded-lg px-5 text-sm gap-2",
  lg: "h-12 rounded-xl px-6 text-sm gap-2.5",
  xl: "h-[60px] rounded-xl px-[30px] text-sm gap-3",
  icon: "h-[38px] w-[38px] rounded-md p-0",
};

/** Button look for elements that are not buttons, such as links. */
export function buttonClass({
  variant = "secondary",
  size = "sm",
  className,
}: { variant?: Variant; size?: Size; className?: string } = {}) {
  return cn(
    "inline-flex items-center justify-center whitespace-nowrap border font-medium transition-colors focus-ring disabled:opacity-50 disabled:pointer-events-none",
    VARIANTS[variant],
    SIZES[size],
    className
  );
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(function Button(
  { variant = "secondary", size = "sm", loading, className, children, disabled, ...rest },
  ref
) {
  return (
    <button
      ref={ref}
      disabled={disabled || loading}
      aria-busy={loading || undefined}
      className={buttonClass({ variant, size, className })}
      {...rest}
    >
      {loading ? "…" : children}
    </button>
  );
});
