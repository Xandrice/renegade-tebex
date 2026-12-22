import Link from "next/link";
import { cn } from "@/components/ui/cn";
import { ArrowRightIcon } from "@/components/ui/icons";
import { formatAmount } from "@/lib/format";
import { getDiscount } from "@/lib/package-view";
import { packageHref } from "@/lib/tebex";
import type { TebexPackage } from "@/lib/tebex-types";
import { PackageArt } from "./PackageArt";

/** Grid cell. The parent draws the outer top and left lines, each cell draws its right and bottom. */
export function PackageCard({
  pkg,
  eager,
  className,
}: {
  pkg: TebexPackage;
  /** Set for cards that are visible as soon as the page opens. */
  eager?: boolean;
  className?: string;
}) {
  const discount = getDiscount(pkg);

  return (
    <article
      className={cn(
        "group relative flex flex-col border-b border-r border-border p-5 transition-colors duration-200 hover:bg-primary/5 sm:p-[30px]",
        className
      )}
    >
      <PackageArt
        src={pkg.image}
        alt=""
        eager={eager}
        sizes="(min-width: 1280px) 303px, (min-width: 640px) 45vw, 100vw"
        className="aspect-video rounded-xl"
      />
      {discount ? (
        <span className="absolute left-[35px] top-[35px] rounded-md bg-primary px-2 py-1 text-[11px] font-bold leading-4 text-primary-foreground sm:left-[45px] sm:top-[45px]">
          -{discount.percent}%
        </span>
      ) : null}

      <p className="label-caps mt-6 text-[10px]">{pkg.category.name}</p>
      <h3 className="mt-1.5 font-display text-xl font-medium leading-7 tracking-tight">
        <Link
          href={packageHref(pkg)}
          className="after:absolute after:inset-0 after:content-[''] focus-visible:outline-none focus-visible:after:outline-2 focus-visible:after:-outline-offset-2 focus-visible:after:outline-ring"
        >
          {pkg.name}
        </Link>
      </h3>

      <div className="mt-auto pt-2.5">
        <div className="flex items-center justify-between gap-3 border-t border-border pt-[26px]">
          <p className="flex items-baseline gap-2 font-display">
            {discount ? (
              <s className="text-[13px] text-subtle-foreground">{formatAmount(discount.original)}</s>
            ) : null}
            <span className="text-xl font-bold leading-6 tracking-tight">
              {formatAmount(pkg.total_price)}
            </span>
            <span className="text-xs font-medium text-muted-foreground">{pkg.currency}</span>
          </p>
          <span
            aria-hidden
            className="flex items-center gap-2.5 text-[11px] font-bold uppercase tracking-[0.1em] text-accent-text"
          >
            Buy
            <ArrowRightIcon className="transition-transform duration-200 group-hover:translate-x-1" />
          </span>
        </div>
      </div>
    </article>
  );
}
