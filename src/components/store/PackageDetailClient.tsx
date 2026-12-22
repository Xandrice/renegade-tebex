"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useRef, useState } from "react";
import { Button, buttonClass } from "@/components/ui/Button";
import { cn } from "@/components/ui/cn";
import { ArrowLeftIcon, ArrowRightIcon, CartIcon, YouTubeIcon } from "@/components/ui/icons";
import { SectionHeading } from "@/components/ui/Section";
import { formatAmount } from "@/lib/format";
import { getDiscount, getPackageImages, getYouTubeId } from "@/lib/package-view";
import type { TebexPackage } from "@/lib/tebex-types";
import { addToCart } from "@/stores/useCartStore";
import { PackageCard } from "./PackageCard";
import { PackageGallery } from "./PackageGallery";

type Tab = "details" | "preview";
type Status = { type: "added" | "error"; text: string } | null;

export function PackageDetailClient({
  pkg,
  position,
  related,
  backHref,
}: {
  pkg: TebexPackage;
  /** 1-based place inside the category, 0 when unknown. */
  position: number;
  related: TebexPackage[];
  backHref: string;
}) {
  const router = useRouter();
  const [quantity, setQuantity] = useState(1);
  const [pending, setPending] = useState<"purchase" | "cart" | null>(null);
  const [status, setStatus] = useState<Status>(null);
  const [tab, setTab] = useState<Tab>("details");
  const tabsRef = useRef<HTMLDivElement>(null);

  const discount = getDiscount(pkg);
  const videoId = getYouTubeId(pkg);

  async function handleAdd(action: "purchase" | "cart") {
    setPending(action);
    setStatus(null);
    try {
      await addToCart(pkg.id, quantity);
      if (action === "purchase") router.push("/cart");
      else setStatus({ type: "added", text: "Added to your cart." });
    } catch {
      setStatus({
        type: "error",
        text: "Could not add this to your cart. Log in with FiveM, then try again.",
      });
    } finally {
      setPending(null);
    }
  }

  function showPreview() {
    setTab("preview");
    tabsRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  return (
    <div className="flex flex-col">
      <div className="flex flex-col border-y border-border lg:flex-row">
        <div className="flex flex-col py-8 lg:w-[380px] lg:shrink-0 lg:border-r lg:border-border lg:px-5 lg:pb-2.5 lg:pt-10">
          <p className="eyebrow">
            {position ? `${String(position).padStart(2, "0")} — ` : null}
            {pkg.category.name}
          </p>
          <h1 className="page-title mt-8 text-4xl">{pkg.name}</h1>

          <p className="mt-7 flex items-baseline gap-4 border-b border-border pb-8 font-display">
            {discount ? (
              <s className="text-lg text-subtle-foreground">{formatAmount(discount.original)}</s>
            ) : null}
            <span className="text-[40px] font-bold leading-10 tracking-[-0.03em]">
              {formatAmount(pkg.total_price)}
            </span>
            <span className="-ml-1 text-base text-muted-foreground">{pkg.currency}</span>
          </p>

          {!pkg.disable_quantity ? (
            <div className="mt-6 flex items-center justify-between">
              <span className="label-caps">Quantity</span>
              <div className="flex items-center gap-1">
                <Button
                  variant="outline"
                  size="icon"
                  aria-label="Decrease quantity"
                  disabled={quantity <= 1}
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                >
                  −
                </Button>
                <span
                  aria-live="polite"
                  className="w-10 text-center text-sm font-semibold tabular-nums"
                >
                  {quantity}
                </span>
                <Button
                  variant="outline"
                  size="icon"
                  aria-label="Increase quantity"
                  onClick={() => setQuantity((q) => q + 1)}
                >
                  +
                </Button>
              </div>
            </div>
          ) : null}

          <div className={cn("space-y-[15px]", pkg.disable_quantity ? "mt-8 lg:mt-[60px]" : "mt-6")}>
            {videoId ? (
              <Button variant="solid" size="xl" className="w-full" onClick={showPreview}>
                <YouTubeIcon className="text-base" />
                Preview
              </Button>
            ) : null}
            <Button
              variant="solid"
              size="xl"
              className="w-full justify-between"
              loading={pending === "purchase"}
              disabled={pending !== null}
              onClick={() => handleAdd("purchase")}
            >
              Purchase
              <ArrowRightIcon />
            </Button>
            <Button
              variant="outline"
              size="xl"
              className="w-full font-bold uppercase tracking-[0.06em]"
              loading={pending === "cart"}
              disabled={pending !== null}
              onClick={() => handleAdd("cart")}
            >
              <CartIcon />
              Add to cart
            </Button>
          </div>

          <p
            role="status"
            className={cn(
              "mt-4 min-h-5 text-[13px]",
              status?.type === "error" ? "text-danger" : "text-success"
            )}
          >
            {status?.text}
            {status?.type === "added" ? (
              <Link href="/cart" className="ml-2 font-semibold text-accent-text hover:underline">
                View cart
              </Link>
            ) : null}
          </p>

          <Link
            href={backHref}
            className={buttonClass({
              variant: "outline",
              className:
                "mt-auto h-[47px] w-fit rounded-full px-[30px] text-[11px] font-bold uppercase tracking-[0.08em] text-muted-foreground hover:text-foreground max-lg:mt-4",
            })}
          >
            <ArrowLeftIcon />
            Back
          </Link>
        </div>

        <div className="min-w-0 flex-1 max-lg:order-first max-lg:pt-8 lg:px-[60px] lg:pb-14 lg:pt-10">
          <PackageGallery images={getPackageImages(pkg)} name={pkg.name} />
        </div>
      </div>

      <div ref={tabsRef} className="scroll-mt-6 border-b border-border pb-10 pt-8 lg:px-5">
        <div className="flex items-end justify-between border-b border-border">
          <div role="tablist" aria-label="Package information" className="flex gap-[30px]">
            <TabButton id="details" active={tab} onSelect={setTab}>
              Details
            </TabButton>
            {videoId ? (
              <TabButton id="preview" active={tab} onSelect={setTab}>
                <YouTubeIcon className="text-sm" />
                Preview
              </TabButton>
            ) : null}
          </div>
          {discount ? (
            <span className="mb-[30px] rounded-md bg-primary px-3 py-1.5 text-[11px] font-bold uppercase leading-[15px] tracking-[0.06em] text-primary-foreground">
              Save {discount.percent}%
            </span>
          ) : null}
        </div>

        <div
          role="tabpanel"
          id={`panel-${tab}`}
          aria-labelledby={`tab-${tab}`}
          className="mt-[30px]"
        >
          {tab === "preview" && videoId ? (
            <iframe
              src={`https://www.youtube-nocookie.com/embed/${videoId}`}
              title={`${pkg.name} preview`}
              loading="lazy"
              allow="encrypted-media; fullscreen; picture-in-picture"
              className="aspect-video w-full rounded-2xl border border-border"
            />
          ) : (
            <div
              className="tile rich-text min-h-[120px] rounded-xl p-4 sm:p-5"
              dangerouslySetInnerHTML={{ __html: pkg.description }}
            />
          )}
        </div>
      </div>

      {related.length ? (
        <section className="mt-24">
          <SectionHeading eyebrow={pkg.category.name} title="More like this" className="mb-0" />
          <div className="grid border-l border-border sm:grid-cols-2 lg:grid-cols-4">
            {related.map((item) => (
              <PackageCard key={item.id} pkg={item} className="lg:p-5" />
            ))}
          </div>
        </section>
      ) : null}
    </div>
  );
}

function TabButton({
  id,
  active,
  onSelect,
  children,
}: {
  id: Tab;
  active: Tab;
  onSelect: (tab: Tab) => void;
  children: React.ReactNode;
}) {
  const selected = id === active;
  return (
    <button
      type="button"
      role="tab"
      id={`tab-${id}`}
      aria-selected={selected}
      aria-controls={`panel-${id}`}
      onClick={() => onSelect(id)}
      className={cn(
        "flex items-center gap-2.5 border-b-2 py-[15px] text-[13px] font-bold uppercase tracking-[0.05em] transition-colors",
        selected
          ? "border-primary text-foreground"
          : "border-transparent text-subtle-foreground hover:text-foreground"
      )}
    >
      {children}
    </button>
  );
}
