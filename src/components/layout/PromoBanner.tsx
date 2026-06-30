import { getPromoBannerText, getPromoCode } from "@/lib/site";

export function PromoBanner() {
  const text = getPromoBannerText();
  const code = getPromoCode();
  if (!text && !code) return null;

  return (
    <div className="relative z-50 overflow-hidden border-b border-gold/20 bg-gold/10">
      <div className="mx-auto flex max-w-[1600px] items-center justify-center gap-2 px-4 py-1.5 text-center sm:px-6">
        <p className="font-display text-[11px] font-semibold uppercase tracking-[0.18em] text-gold">
          {text}
          {code ? (
            <span className="ml-2 rounded-sm border border-gold/40 bg-gold/15 px-1.5 py-0.5 tracking-widest">
              {code}
            </span>
          ) : null}
        </p>
      </div>
    </div>
  );
}
