import Link from "next/link";
import { StoreShell } from "@/components/layout/StoreShell";
import { PageContainer, PageHeader } from "@/components/ui/PageHeader";
import { buttonClass } from "@/components/ui/Button";
import { Card, CardBody } from "@/components/ui/Card";

export const metadata = { title: "Checkout cancelled" };

export default function CheckoutCancelPage() {
  return (
    <StoreShell>
      <PageContainer>
        <PageHeader
          title="Checkout cancelled"
          eyebrow="Checkout"
          description="Your cart has been preserved. You can continue when ready."
        />
        <Card className="max-w-[640px]">
          <CardBody className="space-y-5 sm:p-[30px]">
            <p className="text-sm text-muted-foreground">
              No payment was taken. Return to your cart to try again.
            </p>
            <div className="flex flex-wrap gap-3">
              <Link href="/cart" className={buttonClass({ variant: "solid", size: "md" })}>
                Back to cart
              </Link>
              <Link href="/store" className={buttonClass({ variant: "outline", size: "md" })}>
                Continue shopping
              </Link>
            </div>
          </CardBody>
        </Card>
      </PageContainer>
    </StoreShell>
  );
}
