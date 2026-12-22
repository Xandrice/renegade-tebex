import { formatAmount } from "@/lib/format";
import type { TebexSidebarModule } from "@/lib/tebex-types";
import { UserAvatar } from "./UserAvatar";

/**
 * Shows the "Top customer" module when it is enabled in the Tebex panel.
 * Otherwise falls back to the newest entry of the "Recent payments" module.
 */
function getSupporter(modules: TebexSidebarModule[]) {
  for (const item of modules) {
    if (item.type === "top_customer" && item.data.username) {
      const { username, total } = item.data;
      return {
        label: "Top customer",
        name: username,
        detail: total ? `Total: ${formatAmount(total)}` : "Thank you for the support",
        avatar: null,
      };
    }
  }
  for (const item of modules) {
    const latest = item.type === "recent_payments" ? item.data.payments?.[0] : null;
    if (latest) {
      return {
        label: "Latest supporter",
        name: latest.username,
        detail: "Thank you for the support",
        avatar: latest.avatar_url,
      };
    }
  }
  return null;
}

export function SupporterCard({ modules }: { modules: TebexSidebarModule[] }) {
  const supporter = getSupporter(modules);

  return (
    <div className="tile flex min-h-[78px] items-center gap-3 px-3 py-2.5">
      <UserAvatar src={supporter?.avatar} className="rounded-full" />
      <div className="min-w-0">
        <p className="label-caps">{supporter?.label ?? "Top customer"}</p>
        <p className="truncate text-sm font-semibold leading-5 text-foreground">
          {supporter?.name ?? "This could be you"}
        </p>
        {supporter ? (
          <p className="text-[11.5px] leading-[15px] text-subtle-foreground">{supporter.detail}</p>
        ) : null}
      </div>
    </div>
  );
}
