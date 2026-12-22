"use client";

import Link from "next/link";
import { useEffect } from "react";
import { AuthGate, CheckoutButton, CouponForm } from "@/components/store/CheckoutButton";
import { CartLineItem } from "@/components/store/CartLineItem";
import { Card, CardBody, CardTitle } from "@/components/ui/Card";
import { EmptyState } from "@/components/ui/Section";
import { buttonClass } from "@/components/ui/Button";
import { formatAmount } from "@/lib/format";
import { ensureBasket, refreshBasket, syncBasketAfterAuth, useCartStore } from "@/stores/useCartStore";

export function CartPageClient() {
  const basket = useCartStore((s) => s.basket);
  const basketIdent = useCartStore((s) => s.basketIdent);
  const isLoading = useCartStore((s) => s.isLoading);
  const hasHydrated = useCartStore((s) => s.hasHydrated);

  useEffect(() => {
    if (!hasHydrated) return;

    const params = new URLSearchParams(window.location.search);
    if (params.get("success") === "true" && basketIdent) {
      syncBasketAfterAuth().catch(() => undefined);
      return;
    }

    if (basketIdent) {
      refreshBasket().catch(() => ensureBasket().catch(() => undefined));
      return;
    }

    ensureBasket().catch(() => undefined);
  }, [hasHydrated, basketIdent]);

  if (!basket || !basketIdent) {
    return (
      <EmptyState
        title="Your cart is empty"
        description="Browse the store and add packages to get started."
        action={
          <Link href="/store" className={buttonClass({ variant: "solid", size: "lg" })}>
            Browse packages
          </Link>
        }
      />
    );
  }

  const items = basket.packages ?? [];

  return (
    <div className="grid gap-6 lg:grid-cols-[1fr_400px]">
      <Card className="self-start">
        <CardBody className="sm:p-[30px]">
          <CardTitle>Cart items</CardTitle>
          {items.length ? (
            items.map((item, index) => (
              <CartLineItem key={`${item.package?.id ?? index}`} item={item} />
            ))
          ) : (
            <EmptyState
              className="mt-5"
              title="No items yet"
              description="Add packages from the store."
              action={
                <Link href="/store" className={buttonClass({ variant: "outline", size: "md" })}>
                  Browse packages
                </Link>
              }
            />
          )}
        </CardBody>
      </Card>

      <div className="lg:sticky lg:top-6 lg:self-start">
        <Card>
          <CardBody className="space-y-5 sm:p-[30px]">
            <CardTitle>Order summary</CardTitle>
            <div className="space-y-2.5 text-sm">
              <div className="flex justify-between">
                <span className="text-muted-foreground">Subtotal</span>
                <span>
                  {formatAmount(basket.base_price)} {basket.currency}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Tax</span>
                <span>
                  {formatAmount(basket.sales_tax)} {basket.currency}
                </span>
              </div>
              <div className="flex items-baseline justify-between border-t border-border pt-4">
                <span className="font-semibold">Total</span>
                <span className="font-display text-[28px] font-bold leading-8 tracking-tight">
                  {formatAmount(basket.total_price)}
                  <span className="ml-1.5 text-sm font-medium text-muted-foreground">
                    {basket.currency}
                  </span>
                </span>
              </div>
            </div>
            <CouponForm basketIdent={basketIdent} />
            <AuthGate basketIdent={basketIdent} />
            <CheckoutButton basket={basket} />
            {isLoading ? (
              <p className="text-center text-xs text-muted-foreground">Updating cart…</p>
            ) : null}
          </CardBody>
        </Card>
      </div>
    </div>
  );
}
