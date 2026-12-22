"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { DiscordIcon, HeadsetIcon } from "@/components/ui/icons";
import { getDiscordInvite } from "@/lib/site";

export function DiscordCard() {
  const invite = getDiscordInvite();
  const [online, setOnline] = useState<number | null>(null);

  useEffect(() => {
    if (!invite) return;
    let cancelled = false;
    fetch("/api/discord/members")
      .then((res) => (res.ok ? res.json() : null))
      .then((data: { count?: number | null } | null) => {
        if (!cancelled && data?.count != null) setOnline(data.count);
      })
      .catch(() => undefined);
    return () => {
      cancelled = true;
    };
  }, [invite]);

  const Icon = invite ? DiscordIcon : HeadsetIcon;

  return (
    <Link
      href={invite ?? "/support"}
      {...(invite ? { target: "_blank", rel: "noopener noreferrer" } : null)}
      className="tile tile-hover group flex min-h-[78px] items-center gap-6 px-6 py-2.5"
    >
      <Icon className="shrink-0 text-2xl text-muted-foreground transition-colors duration-200 group-hover:text-accent-text" />
      <div>
        <p className="text-[13px] font-bold uppercase leading-5 tracking-[0.06em] text-muted-foreground transition-colors duration-200 group-hover:text-accent-text">
          {invite ? "Join Discord" : "Need help?"}
        </p>
        <p className="text-[11.5px] leading-[18px] text-subtle-foreground">
          {online != null ? (
            <>
              <span className="font-semibold text-accent-text">{online.toLocaleString("en-US")}</span>{" "}
              users online
            </>
          ) : invite ? (
            "Support, events and city news"
          ) : (
            "Purchases, delivery and refunds"
          )}
        </p>
      </div>
    </Link>
  );
}
