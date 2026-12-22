import { getPromoBannerText, getPromoCode } from "@/lib/site";

const COPIES_PER_HALF = 5;

/** Scrolling strip at the very top. The track is two identical halves, so the loop has no seam. */
export function PromoBanner() {
  const code = getPromoCode();
  const text = [getPromoBannerText(), code ? `Use code ${code} at checkout` : null]
    .filter(Boolean)
    .join(" - ");
  if (!text) return null;

  return (
    <div className="h-10 overflow-hidden bg-primary text-primary-foreground">
      <p className="sr-only">{text}</p>
      <div
        aria-hidden
        className="flex h-full w-max animate-marquee items-center hover:[animation-play-state:paused]"
      >
        {Array.from({ length: COPIES_PER_HALF * 2 }, (_, i) => (
          <span
            key={i}
            className="shrink-0 whitespace-nowrap pr-[50px] text-sm font-bold uppercase tracking-[0.08em]"
          >
            {text}
          </span>
        ))}
      </div>
    </div>
  );
}
