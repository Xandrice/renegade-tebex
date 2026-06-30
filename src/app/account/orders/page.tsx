import { StoreShell } from "@/components/layout/StoreShell";
import { OrdersPageClient } from "@/components/store/OrdersPageClient";
import { PageContainer, PageHeader } from "@/components/ui/PageHeader";

export const metadata = {
  title: "Orders",
};

export default function OrdersPage() {
  return (
    <StoreShell>
      <PageContainer>
        <PageHeader title="Order history" description="Past purchases linked to your CFX account." />
        <OrdersPageClient />
      </PageContainer>
    </StoreShell>
  );
}
