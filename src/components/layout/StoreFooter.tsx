import Link from "next/link";
import { ThemeToggle } from "@/components/layout/ThemeToggle";
import { DiscordIcon } from "@/components/ui/icons";
import {
  FOOTER_TAGLINE,
  getDiscordInvite,
  SITE_BRAND,
  SITE_NAME,
  STAFF_DASHBOARD_URL,
} from "@/lib/site";
import { categoryHref } from "@/lib/tebex";
import type { TebexCategory } from "@/lib/tebex-types";

const TEBEX_LINKS = [
  { label: "Impressum", href: "https://checkout.tebex.io/impressum" },
  { label: "Terms & Conditions", href: "https://checkout.tebex.io/terms" },
  { label: "Privacy Policy", href: "https://checkout.tebex.io/privacy" },
];

export function StoreFooter({ categories }: { categories: TebexCategory[] }) {
  const discord = getDiscordInvite();

  return (
    <footer className="mt-24 sm:mt-36">
      <div className="mx-auto w-full max-w-[1400px] px-5">
        <p className="-ml-[5px] flex flex-wrap items-baseline gap-x-3 lowercase">
          <span className="text-[21vw] font-black leading-[0.95] tracking-[-0.065em] text-foreground sm:text-[142px]">
            {SITE_NAME}
          </span>
          <span className="text-xl font-light tracking-[-0.04em] text-muted-foreground sm:text-[30px]">
            {SITE_BRAND}
          </span>
        </p>

        <div className="mt-6 border-t border-border sm:mt-10" />

        <div className="flex flex-col gap-12 pb-14 pt-10 lg:flex-row lg:justify-between lg:pt-[50px]">
          <div className="max-w-[570px]">
            <p className="text-lg leading-[30px] text-muted-foreground sm:text-xl">
              {FOOTER_TAGLINE}
            </p>
            <div className="mt-9 flex flex-col items-start gap-6">
              {discord ? (
                <Link
                  href={discord}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Discord"
                  className="rounded-sm text-[28px] text-subtle-foreground transition-colors hover:text-accent-text"
                >
                  <DiscordIcon />
                </Link>
              ) : null}
              <ThemeToggle />
            </div>
            <div className="mt-8 space-y-1 text-xs leading-[21px] text-subtle-foreground">
              <p>
                {new Date().getFullYear()} © {SITE_NAME} {SITE_BRAND}. All rights reserved.
              </p>
              <p>This website is not affiliated with or endorsed by Rockstar Games or Tebex.</p>
            </div>
          </div>

          <div className="flex flex-wrap gap-x-20 gap-y-10">
            <FooterColumn title="Sitemap">
              <FooterLink href="/">Home</FooterLink>
              {categories.map((category) => (
                <FooterLink key={category.id} href={categoryHref(category)}>
                  {category.name}
                </FooterLink>
              ))}
              <FooterLink href="/faq">FAQ</FooterLink>
              <FooterLink href="/support">Support</FooterLink>
            </FooterColumn>
            <FooterColumn title="Legal">
              <FooterLink href="/terms">Terms of service</FooterLink>
              <FooterLink href="/privacy">Privacy policy</FooterLink>
              <FooterLink href={STAFF_DASHBOARD_URL} external>
                Staff
              </FooterLink>
            </FooterColumn>
          </div>
        </div>
      </div>

      <div className="bg-white text-[#55595f]">
        <div className="flex flex-col gap-2 px-5 py-3 text-[11px] sm:px-8 lg:flex-row lg:items-center lg:gap-8 lg:py-2">
          <span className="text-[15px] font-semibold leading-none tracking-tight">tebex</span>
          <p>
            Checkout is owned &amp; operated by Tebex Limited, who handle product fulfilment, billing
            support and refunds.
          </p>
          <nav aria-label="Tebex" className="flex flex-wrap gap-4 lg:ml-auto">
            {TEBEX_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="underline hover:text-black"
              >
                {link.label}
              </a>
            ))}
          </nav>
        </div>
      </div>
    </footer>
  );
}

function FooterColumn({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <nav aria-label={title}>
      <p className="label-caps">{title}</p>
      <ul className="mt-6 space-y-2.5">{children}</ul>
    </nav>
  );
}

function FooterLink({
  href,
  external,
  children,
}: {
  href: string;
  external?: boolean;
  children: React.ReactNode;
}) {
  return (
    <li>
      <Link
        href={href}
        {...(external ? { target: "_blank", rel: "noopener noreferrer" } : null)}
        className="rounded-sm text-base leading-[25px] text-foreground transition-colors hover:text-accent-text"
      >
        {children}
      </Link>
    </li>
  );
}
