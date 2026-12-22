import { StoreShell } from "@/components/layout/StoreShell";
import { SectionHeading } from "@/components/ui/Section";
import { FaqSection } from "@/components/store/FaqSection";
import { FeaturedPackages } from "@/components/store/FeaturedPackages";
import { HeroSection } from "@/components/store/HeroSection";
import { PromoCountdown } from "@/components/store/PromoCountdown";
import { RecentPayments } from "@/components/store/RecentPayments";
import { getAllPackages, getSidebarModules, isTebexConfigured } from "@/lib/tebex";
import type { TebexPackage, TebexSidebarModule } from "@/lib/tebex-types";

/** Packages picked with "Featured package" modules in Tebex, or the first few if there are none. */
function pickFeatured(modules: TebexSidebarModule[], packages: TebexPackage[]) {
  const featured = modules.flatMap((item) =>
    item.type === "featured_package" && item.data.package ? [item.data.package] : []
  );
  return featured.length ? featured : packages.slice(0, 5);
}

export default async function HomePage() {
  const configured = isTebexConfigured();
  const [modules, packages] = configured
    ? await Promise.all([
        getSidebarModules().catch(() => []),
        getAllPackages().catch(() => []),
      ])
    : [[], []];

  const featured = pickFeatured(modules, packages);
  const payments = modules.flatMap((item) =>
    item.type === "recent_payments" ? (item.data.payments ?? []) : []
  );

  return (
    <StoreShell>
      <HeroSection modules={modules} />

      <div className="mx-auto flex w-full max-w-[1420px] flex-col gap-24 px-5 pt-24 sm:gap-[150px] sm:pt-[146px]">
        <section>
          <SectionHeading
            eyebrow="Package spotlight"
            title="Featured packages"
            aside={<PromoCountdown />}
          />
          {featured.length ? (
            <FeaturedPackages packages={featured} />
          ) : (
            <p className="text-sm text-muted-foreground">
              {configured
                ? "No packages found in your Tebex store yet."
                : "Configure NEXT_PUBLIC_TEBEX_PUBLIC_TOKEN to load packages."}
            </p>
          )}
        </section>

        {payments.length ? <RecentPayments payments={payments.slice(0, 6)} /> : null}

        <FaqSection />
      </div>
    </StoreShell>
  );
}
