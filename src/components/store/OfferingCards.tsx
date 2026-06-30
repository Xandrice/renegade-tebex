import { Crown, Gift, KeyRound, Zap } from "lucide-react";
import { cn } from "@/components/ui/cn";
import { OFFERINGS } from "@/lib/site";

const ICONS = {
  queue: Zap,
  tokens: Crown,
  pass: KeyRound,
  gift: Gift,
} as const;

export function OfferingCards({ className }: { className?: string }) {
  return (
    <div className={cn("grid gap-4 sm:grid-cols-2 lg:grid-cols-4", className)}>
      {OFFERINGS.map((offer) => {
        const Icon = ICONS[offer.icon];
        return (
          <div key={offer.title} className="echo-card group rounded-md p-5">
            <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-md border border-gold/30 bg-gold/10">
              <Icon className="h-5 w-5 text-gold" />
            </div>
            <h3 className="font-display text-base font-bold uppercase tracking-wide text-foreground">
              {offer.title}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
              {offer.description}
            </p>
          </div>
        );
      })}
    </div>
  );
}
