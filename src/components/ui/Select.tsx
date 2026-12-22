import { forwardRef, type SelectHTMLAttributes } from "react";
import { cn } from "./cn";

export type SelectProps = SelectHTMLAttributes<HTMLSelectElement>;

export const Select = forwardRef<HTMLSelectElement, SelectProps>(function Select(
  { className, children, ...rest },
  ref
) {
  return (
    <select
      ref={ref}
      className={cn(
        "h-[38px] w-full rounded-md border border-input bg-surface-2 px-3 text-sm text-foreground transition-colors focus-ring focus:border-primary",
        className
      )}
      {...rest}
    >
      {children}
    </select>
  );
});
