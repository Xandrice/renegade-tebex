import { StoreShell } from "@/components/layout/StoreShell";
import { StoreCatalog } from "@/components/store/StoreCatalog";
import { PageContainer, PageHeader } from "@/components/ui/PageHeader";
import { getAllPackages, getCategories, isTebexConfigured } from "@/lib/tebex";

export const metadata = {
  title: "Store",
};

export default async function StorePage() {
  const configured = isTebexConfigured();
  const packages = configured ? await getAllPackages().catch(() => []) : [];
  const categories = configured ? await getCategories(false).catch(() => []) : [];

  return (
    <StoreShell>
      <PageContainer>
        <PageHeader
          title="The store"
          eyebrow="Los Santos"
          description="VIP, rides, clothing, and perks for your character — everything listed here delivers in-game."
        />
        <StoreCatalog
          packages={packages}
          categories={categories.map((c) => ({ id: c.id, name: c.name }))}
        />
      </PageContainer>
    </StoreShell>
  );
}
