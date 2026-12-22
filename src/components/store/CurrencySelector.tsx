"use client";

import { useEffect, useState } from "react";
import { cn } from "@/components/ui/cn";
import { CaretDownIcon } from "@/components/ui/icons";

const CURRENCIES = ["USD", "EUR", "GBP", "CAD", "AUD"] as const;
export type DisplayCurrency = (typeof CURRENCIES)[number];

const STORAGE_KEY = "renegade-display-currency";

function readStoredCurrency(): DisplayCurrency {
  if (typeof window === "undefined") return "USD";
  const stored = localStorage.getItem(STORAGE_KEY) as DisplayCurrency | null;
  return stored && CURRENCIES.includes(stored) ? stored : "USD";
}

export function CurrencySelector({ className }: { className?: string }) {
  const [currency, setCurrency] = useState<DisplayCurrency>(readStoredCurrency);

  function handleChange(value: string) {
    const next = value as DisplayCurrency;
    setCurrency(next);
    localStorage.setItem(STORAGE_KEY, next);
    window.dispatchEvent(new CustomEvent("currency-change", { detail: next }));
  }

  return (
    <div
      className={cn(
        "relative w-fit text-muted-foreground transition-colors hover:text-foreground",
        className
      )}
    >
      <select
        aria-label="Display currency"
        value={currency}
        onChange={(e) => handleChange(e.target.value)}
        className="h-[38px] cursor-pointer appearance-none rounded-full bg-transparent pl-3.5 pr-8 text-[11px] font-semibold text-inherit focus-ring"
      >
        {CURRENCIES.map((code) => (
          <option key={code} value={code}>
            {code}
          </option>
        ))}
      </select>
      <CaretDownIcon className="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 text-[11px]" />
    </div>
  );
}

export function useDisplayCurrency() {
  const [currency, setCurrency] = useState<DisplayCurrency>(readStoredCurrency);

  useEffect(() => {
    const handler = (event: Event) => {
      const detail = (event as CustomEvent<DisplayCurrency>).detail;
      if (detail) setCurrency(detail);
    };

    window.addEventListener("currency-change", handler);
    return () => window.removeEventListener("currency-change", handler);
  }, []);

  return currency;
}
