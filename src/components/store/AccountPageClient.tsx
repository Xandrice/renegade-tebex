"use client";

import Link from "next/link";
import { useEffect } from "react";
import { Button, buttonClass } from "@/components/ui/Button";
import { Card, CardBody, CardTitle } from "@/components/ui/Card";
import { getDiscordInvite } from "@/lib/site";
import { refreshBasket, syncBasketAfterAuth, useCartStore } from "@/stores/useCartStore";

export function AccountPageClient() {
  const username = useCartStore((s) => s.username);
  const usernameId = useCartStore((s) => s.usernameId);
  const basketIdent = useCartStore((s) => s.basketIdent);
  const hasHydrated = useCartStore((s) => s.hasHydrated);
  const clearCart = useCartStore((s) => s.clearCart);
  const discord = getDiscordInvite();

  useEffect(() => {
    if (!hasHydrated || !basketIdent) return;

    const params = new URLSearchParams(window.location.search);
    if (params.get("success") === "true") {
      syncBasketAfterAuth().catch(() => undefined);
      return;
    }

    refreshBasket().catch(() => undefined);
  }, [hasHydrated, basketIdent]);

  const displayName = username ?? (usernameId ? `User #${usernameId}` : null);

  return (
    <div className="grid gap-4 md:grid-cols-2">
      <Card>
        <CardBody className="space-y-5 sm:p-[30px]">
          <CardTitle>Your account</CardTitle>
          {displayName ? (
            <p className="text-sm">
              Linked CFX account:{" "}
              <span className="font-semibold text-accent-text">{displayName}</span>
            </p>
          ) : (
            <p className="text-sm text-muted-foreground">
              No account linked yet. Sign in before checkout.
            </p>
          )}
          <div className="flex flex-wrap gap-2">
            {!displayName ? (
              <Link href="/login" className={buttonClass({ variant: "solid", size: "md" })}>
                Login with FiveM
              </Link>
            ) : null}
            <Link href="/cart" className={buttonClass({ variant: "outline", size: "md" })}>
              Open cart
            </Link>
          </div>
        </CardBody>
      </Card>

      <Card>
        <CardBody className="space-y-5 sm:p-[30px]">
          <CardTitle>Support</CardTitle>
          <p className="text-sm text-muted-foreground">
            Need help with a purchase? Reach out on Discord or visit the support page.
          </p>
          <div className="flex flex-wrap gap-2">
            {discord ? (
              <Link
                href={discord}
                target="_blank"
                rel="noopener noreferrer"
                className={buttonClass({ variant: "outline", size: "md" })}
              >
                Discord support
              </Link>
            ) : null}
            <Link href="/support" className={buttonClass({ variant: "outline", size: "md" })}>
              Support page
            </Link>
          </div>
          <Button
            variant="ghost"
            className="-ml-3.5 text-danger hover:text-danger"
            onClick={() => {
              clearCart();
              window.location.reload();
            }}
          >
            Sign out (clear local session)
          </Button>
        </CardBody>
      </Card>
    </div>
  );
}
