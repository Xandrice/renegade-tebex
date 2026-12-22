"use client";

import { useEffect, useState } from "react";
import { Button } from "@/components/ui/Button";
import { Card, CardBody, CardTitle } from "@/components/ui/Card";
import { ArrowRightIcon, DiscordIcon } from "@/components/ui/icons";
import {
  ensureBasket,
  useCartStore,
} from "@/stores/useCartStore";

export function LoginPageClient() {
  const basketIdent = useCartStore((s) => s.basketIdent);
  const username = useCartStore((s) => s.username);
  const hasHydrated = useCartStore((s) => s.hasHydrated);
  const [loading, setLoading] = useState<string | null>(null);

  useEffect(() => {
    if (!hasHydrated) return;
    ensureBasket().catch(() => undefined);
  }, [hasHydrated]);

  async function handleAuth(providerName: string) {
    setLoading(providerName);
    try {
      const ident = basketIdent ?? (await ensureBasket());
      const returnUrl = `${window.location.origin}/account?success=true`;
      const res = await fetch(
        `/api/basket/${ident}/auth?returnUrl=${encodeURIComponent(returnUrl)}&provider=${providerName}`,
        { cache: "no-store" }
      );
      if (!res.ok) throw new Error("Auth failed");

      const data = (await res.json()) as {
        provider?: { name: string; url: string };
        providers?: { name: string; url: string }[];
      };

      const url =
        data.provider?.url ??
        data.providers?.find((p) =>
          p.name.toLowerCase().includes(providerName.toLowerCase())
        )?.url;

      if (!url) throw new Error("No auth provider found");
      window.location.href = url;
    } catch {
      alert("Authentication could not be started.");
    } finally {
      setLoading(null);
    }
  }

  if (username) {
    return (
      <Card className="max-w-[560px]">
        <CardBody className="space-y-5 sm:p-[30px]">
          <CardTitle>You&apos;re linked</CardTitle>
          <p className="text-sm text-muted-foreground">
            Playing as <span className="font-semibold text-accent-text">{username}</span>
          </p>
          <Button
            variant="solid"
            size="xl"
            className="w-full justify-between"
            onClick={() => (window.location.href = "/account")}
          >
            Account
            <ArrowRightIcon />
          </Button>
        </CardBody>
      </Card>
    );
  }

  return (
    <Card className="max-w-[560px]">
      <CardBody className="space-y-4 sm:p-[30px]">
        <CardTitle>Link before you buy</CardTitle>
        <p className="text-sm leading-relaxed text-muted-foreground">
          Your CFX account is how we know which character gets VIP, vehicles, and items after
          checkout. Discord works too if it&apos;s enabled on the server store.
        </p>
        <Button
          variant="solid"
          size="xl"
          className="w-full justify-between"
          loading={loading === "fivem"}
          onClick={() => handleAuth("fivem")}
        >
          Continue with FiveM
          <ArrowRightIcon />
        </Button>
        <Button
          variant="outline"
          size="xl"
          className="w-full font-bold uppercase tracking-[0.06em]"
          loading={loading === "discord"}
          onClick={() => handleAuth("discord")}
        >
          <DiscordIcon className="text-lg" />
          Continue with Discord
        </Button>
      </CardBody>
    </Card>
  );
}
