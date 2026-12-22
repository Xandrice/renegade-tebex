"use client";

import Link from "next/link";
import { Trash2 } from "lucide-react";
import { PackageArt } from "@/components/store/PackageArt";
import { Button } from "@/components/ui/Button";
import { formatAmount } from "@/lib/format";
import { packageHref } from "@/lib/tebex";
import type { TebexBasketPackage } from "@/lib/tebex-types";
import { removeFromCart, useCartStore } from "@/stores/useCartStore";

export function CartLineItem({ item }: { item: TebexBasketPackage }) {
  const pkg = item.package;
  const isLoading = useCartStore((s) => s.isLoading);

  if (!pkg) return null;

  return (
    <div className="flex items-center gap-5 border-b border-border py-5 last:border-0 last:pb-0">
      <PackageArt
        src={pkg.image}
        alt=""
        sizes="142px"
        className="aspect-video w-24 shrink-0 rounded-lg sm:w-[142px]"
      />
      <div className="flex flex-1 flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <Link href={packageHref(pkg)} className="rounded-sm font-display text-lg font-medium leading-6 transition-colors hover:text-accent-text">
            {pkg.name}
          </Link>
          <p className="mt-0.5 text-[13px] text-muted-foreground">
            {formatAmount(pkg.total_price)} {pkg.currency} each
          </p>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-[13px] text-muted-foreground">Qty {item.qty}</span>
          <Button
            variant="ghost"
            size="icon"
            disabled={isLoading}
            onClick={() => removeFromCart(pkg.id)}
            aria-label={`Remove ${pkg.name}`}
          >
            <Trash2 className="h-4 w-4" />
          </Button>
        </div>
      </div>
    </div>
  );
}
