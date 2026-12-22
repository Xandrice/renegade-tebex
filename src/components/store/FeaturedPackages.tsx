"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { cn } from "@/components/ui/cn";
import { CheckIcon } from "@/components/ui/icons";
import { formatAmount } from "@/lib/format";
import { getDiscount } from "@/lib/package-view";
import { PACKAGE_TRUST } from "@/lib/site";
import { packageHref } from "@/lib/tebex";
import type { TebexPackage } from "@/lib/tebex-types";
import { PackageArt } from "./PackageArt";

const ROTATE_MS = 7000;

/** One large card with a row of thumbnails. It moves on by itself until the visitor takes over. */
export function FeaturedPackages({ packages }: { packages: TebexPackage[] }) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const count = packages.length;

  useEffect(() => {
    if (paused || count < 2) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setInterval(() => setIndex((i) => (i + 1) % count), ROTATE_MS);
    return () => window.clearInterval(id);
  }, [paused, count]);

  const pkg = packages[Math.min(index, count - 1)];
  if (!pkg) return null;

  const href = packageHref(pkg);
  const discount = getDiscount(pkg);

  return (
    <div onPointerEnter={() => setPaused(true)} onFocusCapture={() => setPaused(true)}>
      <article className="shadow-panel overflow-hidden rounded-3xl border border-border-strong bg-card lg:rounded-4xl">
        <div key={pkg.id} className="grid animate-fade lg:grid-cols-[800fr_580fr]">
          <Link href={href} tabIndex={-1} aria-hidden className="relative block">
            <PackageArt
              src={pkg.image}
              alt=""
              eager={index === 0}
              sizes="(min-width: 1024px) 800px, 100vw"
              className="aspect-video h-full w-full lg:aspect-auto lg:min-h-[495px]"
            />
            {discount ? (
              <span className="absolute left-5 top-5 rounded-lg bg-primary px-4 py-2 text-sm font-bold leading-[19px] text-primary-foreground">
                -{discount.percent}%
              </span>
            ) : null}
          </Link>

          <div className="flex flex-col p-6 sm:p-10">
            <Link
              href={href}
              className="group relative flex h-[42px] items-center justify-center rounded-full border border-border bg-muted text-[11px] font-bold uppercase tracking-[0.05em] transition-colors hover:border-primary"
            >
              See package details
              <span className="absolute right-[10px] flex h-6 w-6 items-center justify-center rounded-full bg-primary text-[10px] text-primary-foreground">
                <CheckIcon />
              </span>
            </Link>

            <p className="label-caps mt-8">{pkg.category.name}</p>
            <h3 className="mt-2 text-2xl font-semibold leading-8 tracking-tight">{pkg.name}</h3>

            <ul className="mb-8 mt-9 space-y-5">
              {PACKAGE_TRUST.map((item) => (
                <li key={item.title} className="flex items-center gap-5 pl-1.5">
                  <CheckIcon className="shrink-0 text-xs" />
                  <div>
                    <p className="text-xs font-semibold leading-[18px]">{item.title}</p>
                    <p className="text-[11.5px] leading-5 text-muted-foreground">{item.subtitle}</p>
                  </div>
                </li>
              ))}
            </ul>

            <div className="mt-auto flex items-center justify-between gap-4 border-t border-border pt-6">
              <span className="text-xs font-bold uppercase tracking-[0.08em] text-muted-foreground">
                Price:
              </span>
              <div className="flex items-center gap-5">
                {discount ? (
                  <s className="text-sm font-semibold text-muted-foreground">
                    {formatAmount(discount.original)} {pkg.currency}
                  </s>
                ) : null}
                <Link
                  href={href}
                  className="flex h-[42px] items-center rounded-xl bg-primary px-6 text-base font-bold text-primary-foreground transition-colors hover:bg-primary-hover active:bg-primary-press"
                >
                  {formatAmount(pkg.total_price)} {pkg.currency}
                </Link>
              </div>
            </div>
          </div>
        </div>
      </article>

      {count > 1 ? (
        <div className="mt-6 flex gap-4 overflow-x-auto p-0.5 lg:mt-9">
          {packages.map((item, i) => (
            <button
              key={item.id}
              type="button"
              aria-label={`Show ${item.name}`}
              aria-pressed={i === index}
              onClick={() => setIndex(i)}
              className={cn(
                "w-36 shrink-0 overflow-hidden rounded-xl border-2 transition-[border-color,opacity] duration-200 sm:w-[217px]",
                i === index
                  ? "border-muted-foreground"
                  : "border-transparent opacity-60 hover:opacity-100"
              )}
            >
              <PackageArt src={item.image} alt="" sizes="217px" className="aspect-[217/120]" />
            </button>
          ))}
        </div>
      ) : null}
    </div>
  );
}
