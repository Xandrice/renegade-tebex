import Link from "next/link";
import { getDiscordInvite, SITE_BRAND, SITE_NAME, STAFF_DASHBOARD_URL } from "@/lib/site";

export function StoreFooter() {
  const discord = getDiscordInvite();

  return (
    <footer className="mt-auto border-t border-border bg-surface/60">
      <div className="gta-accent-bar opacity-60" />
      <div className="mx-auto flex max-w-[1600px] flex-col gap-4 px-4 py-8 sm:flex-row sm:items-center sm:justify-between sm:px-6">
        <div>
          <p className="gta-heading text-sm text-foreground">
            {SITE_NAME} {SITE_BRAND}
          </p>
          <p className="mt-1 text-xs text-muted-foreground">
            © {new Date().getFullYear()} Player-funded Los Santos RP · Tebex checkout
          </p>
        </div>
        <nav className="flex flex-wrap gap-4 font-display text-xs font-semibold uppercase tracking-wider text-muted-foreground">
          <Link href="/faq" className="hover:text-gold">
            FAQ
          </Link>
          <Link href="/support" className="hover:text-gold">
            Support
          </Link>
          <Link href="/terms" className="hover:text-gold">
            Terms
          </Link>
          <Link href="/privacy" className="hover:text-gold">
            Privacy
          </Link>
          {discord ? (
            <Link
              href={discord}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-gold"
            >
              Discord
            </Link>
          ) : null}
          <Link
            href={STAFF_DASHBOARD_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-gold"
          >
            Staff
          </Link>
        </nav>
      </div>
    </footer>
  );
}
