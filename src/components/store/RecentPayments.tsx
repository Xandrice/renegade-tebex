import { SectionHeading } from "@/components/ui/Section";
import { formatAmount } from "@/lib/format";
import type { TebexRecentPayment } from "@/lib/tebex-types";
import { UserAvatar } from "./UserAvatar";

/** What each row shows (package, price) follows the module's settings in the Tebex panel. */
export function RecentPayments({ payments }: { payments: TebexRecentPayment[] }) {
  return (
    <section>
      <SectionHeading eyebrow="Thank you for your support" title="Recent payments" />
      <ul className="grid gap-4 md:grid-cols-2">
        {payments.map((payment, i) => (
          <li
            key={`${payment.username}-${i}`}
            className="tile flex min-h-20 items-center gap-3 rounded-lg px-4 py-3.5"
          >
            <UserAvatar src={payment.avatar_url} className="rounded-lg" />
            <div className="min-w-0 flex-1">
              <p className="truncate text-[15px] font-semibold leading-[22px]">{payment.username}</p>
              <p className="truncate text-[13px] leading-5 text-subtle-foreground">
                {payment.package?.name ?? "Supported the city"}
              </p>
            </div>
            {payment.price != null ? (
              <p className="shrink-0 text-[13px] font-semibold text-muted-foreground">
                {formatAmount(payment.price)} {payment.currency}
              </p>
            ) : null}
          </li>
        ))}
      </ul>
    </section>
  );
}
