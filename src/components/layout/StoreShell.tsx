import { getCategories, getTopCategories, isTebexConfigured } from "@/lib/tebex";
import { StoreNavbar } from "@/components/layout/StoreNavbar";
import { StoreFooter } from "@/components/layout/StoreFooter";
import { PromoBanner } from "@/components/layout/PromoBanner";

export async function StoreShell({ children }: { children: React.ReactNode }) {
  const categories = isTebexConfigured() ? await getCategories(false).catch(() => []) : [];

  return (
    <>
      <PromoBanner />
      <StoreNavbar categories={categories} />
      <main className="flex-1">{children}</main>
      <StoreFooter categories={getTopCategories(categories)} />
    </>
  );
}
