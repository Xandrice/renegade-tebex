"use client";

import { Menu, X } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { CurrencySelector } from "@/components/store/CurrencySelector";
import { Button, buttonClass } from "@/components/ui/Button";
import { cn } from "@/components/ui/cn";
import { CartIcon, ChevronDownIcon, UserIcon } from "@/components/ui/icons";
import { SITE_BRAND, SITE_NAME } from "@/lib/site";
import { categoryHref, getSubcategories, getTopCategories } from "@/lib/tebex";
import type { TebexCategory } from "@/lib/tebex-types";
import { refreshBasket, useCartStore } from "@/stores/useCartStore";

type NavItem = {
  label: string;
  /** Omitted when the item only opens a menu. */
  href?: string;
  children?: { label: string; href: string }[];
};

const HELP_ITEM: NavItem = {
  label: "Help",
  children: [
    { label: "FAQ", href: "/faq" },
    { label: "Support", href: "/support" },
  ],
};

function buildNavItems(categories: TebexCategory[]): NavItem[] {
  return [
    { label: "Home", href: "/" },
    ...getTopCategories(categories).map((category) => {
      const children = getSubcategories(categories, category.id).map((child) => ({
        label: child.name,
        href: categoryHref(child),
      }));
      return {
        label: category.name,
        href: categoryHref(category),
        children: children.length
          ? [{ label: `All ${category.name}`, href: categoryHref(category) }, ...children]
          : undefined,
      };
    }),
    HELP_ITEM,
  ];
}

export function StoreNavbar({ categories }: { categories: TebexCategory[] }) {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const basketIdent = useCartStore((s) => s.basketIdent);
  const basket = useCartStore((s) => s.basket);
  const username = useCartStore((s) => s.username);
  const usernameId = useCartStore((s) => s.usernameId);
  const hasHydrated = useCartStore((s) => s.hasHydrated);
  const itemCount =
    basket?.packages?.reduce((sum, item) => sum + (item.qty ?? 1), 0) ?? 0;

  useEffect(() => {
    if (!hasHydrated || !basketIdent || basket) return;
    refreshBasket().catch(() => undefined);
  }, [hasHydrated, basketIdent, basket]);

  const items = buildNavItems(categories);
  const accountName = username ?? (usernameId ? `User #${usernameId}` : null);

  const account = (className: string, onClick?: () => void) => (
    <Link
      href={accountName ? "/account" : "/login"}
      onClick={onClick}
      className={buttonClass({
        variant: "solid",
        className: cn("h-[39px] rounded-full px-8 text-[11px] font-extrabold", className),
      })}
    >
      {accountName ? (
        <>
          <UserIcon />
          <span className="max-w-40 truncate normal-case tracking-normal">{accountName}</span>
        </>
      ) : (
        "Login with FiveM"
      )}
    </Link>
  );

  return (
    <header className="relative z-40 mx-auto w-full max-w-[1840px] px-3 pt-3 sm:px-5 sm:pt-5">
      <div className="nav-pill flex h-16 items-center rounded-full pl-3 pr-3 sm:pl-5 sm:pr-5">
        <Link href="/" className="shrink-0 rounded-full" aria-label={`${SITE_NAME} ${SITE_BRAND} home`}>
          <Image
            src="/logo.png"
            alt=""
            width={42}
            height={42}
            loading="eager"
            className="rounded-full"
          />
        </Link>

        <nav
          aria-label="Main"
          className="ml-8 hidden items-center gap-6 lg:flex xl:ml-[60px] xl:gap-11"
        >
          {items.map((item) =>
            item.children ? (
              <NavDropdown key={item.label} item={item} pathname={pathname} />
            ) : (
              <Link
                key={item.label}
                href={item.href ?? "/"}
                aria-current={pathname === item.href ? "page" : undefined}
                className={navItemClass(pathname === item.href)}
              >
                {item.label}
              </Link>
            )
          )}
        </nav>

        <div className="ml-auto flex items-center gap-1.5 sm:gap-3">
          <CurrencySelector className="hidden sm:block" />
          <Link
            href="/cart"
            aria-label={itemCount ? `Cart, ${itemCount} items` : "Cart"}
            className={buttonClass({
              variant: "ghost",
              size: "icon",
              className: "relative rounded-full",
            })}
          >
            <CartIcon className="text-[15px]" />
            {itemCount > 0 ? (
              <span className="absolute -right-0.5 -top-0.5 flex h-[18px] min-w-[18px] items-center justify-center rounded-full bg-primary px-1 text-[11px] font-bold leading-none text-primary-foreground">
                {itemCount}
              </span>
            ) : null}
          </Link>
          {account("hidden sm:inline-flex")}
          <Button
            variant="ghost"
            size="icon"
            className="rounded-full lg:hidden"
            aria-label="Open menu"
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen(true)}
          >
            <Menu className="h-5 w-5" />
          </Button>
        </div>
      </div>

      {mobileOpen ? (
        <MobileMenu items={items} pathname={pathname} onClose={() => setMobileOpen(false)}>
          <CurrencySelector className="mb-3" />
          {account("h-11 w-full", () => setMobileOpen(false))}
        </MobileMenu>
      ) : null}
    </header>
  );
}

function navItemClass(active: boolean) {
  return cn(
    "flex items-center gap-2 whitespace-nowrap rounded-sm py-2 text-[13px] font-semibold transition-colors",
    active ? "text-foreground" : "text-muted-foreground hover:text-foreground"
  );
}

function NavDropdown({ item, pathname }: { item: NavItem; pathname: string }) {
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const active = Boolean(item.children?.some((child) => child.href === pathname));

  return (
    <div
      ref={rootRef}
      className="relative"
      onPointerEnter={(e) => e.pointerType === "mouse" && setOpen(true)}
      onPointerLeave={(e) => e.pointerType === "mouse" && setOpen(false)}
      onBlur={(e) => {
        if (!rootRef.current?.contains(e.relatedTarget)) setOpen(false);
      }}
      onKeyDown={(e) => {
        if (e.key === "Escape") setOpen(false);
      }}
    >
      <button
        type="button"
        aria-expanded={open}
        // A mouse already opened the menu by hovering, so its click must not close it again.
        onClick={(e) => {
          const fromMouse = (e.nativeEvent as PointerEvent).pointerType === "mouse";
          setOpen((value) => (fromMouse ? true : !value));
        }}
        className={navItemClass(active || open)}
      >
        {item.label}
        <ChevronDownIcon
          className={cn("text-[9px] transition-transform duration-200", open && "rotate-180")}
        />
      </button>
      {open ? (
        <div className="absolute -left-[70px] top-full z-50 w-[220px] pt-1.5">
          <ul className="animate-fade rounded-2xl border border-border bg-popover p-2.5 shadow-panel">
            {item.children?.map((child) => (
              <li key={child.href}>
                <Link
                  href={child.href}
                  onClick={() => setOpen(false)}
                  aria-current={pathname === child.href ? "page" : undefined}
                  className={cn(
                    "flex h-10 items-center rounded-lg px-[18px] text-[13px] font-medium transition-[background-color,color,padding] hover:bg-muted hover:pl-[22px] hover:text-foreground",
                    pathname === child.href ? "text-foreground" : "text-muted-foreground"
                  )}
                >
                  {child.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      ) : null}
    </div>
  );
}

function MobileMenu({
  items,
  pathname,
  onClose,
  children,
}: {
  items: NavItem[];
  pathname: string;
  onClose: () => void;
  children: React.ReactNode;
}) {
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    closeRef.current?.focus();
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = "";
    };
  }, [onClose]);

  const links = items.flatMap((item) => [
    ...(item.href ? [{ label: item.label, href: item.href, nested: false }] : []),
    ...(item.children ?? [])
      .filter((child) => child.href !== item.href)
      .map((child) => ({ ...child, nested: Boolean(item.href) })),
  ]);

  return (
    <div className="fixed inset-0 z-50 lg:hidden" role="dialog" aria-modal="true" aria-label="Menu">
      <button
        type="button"
        tabIndex={-1}
        className="absolute inset-0 animate-fade bg-[rgba(5,7,11,0.6)]"
        aria-label="Close menu"
        onClick={onClose}
      />
      <div className="absolute inset-x-3 top-3 flex max-h-[calc(100dvh-24px)] animate-fade flex-col rounded-3xl border border-border bg-popover p-3 shadow-panel">
        <div className="flex items-center justify-between pb-2 pl-3">
          <span className="label-caps">Menu</span>
          <button
            ref={closeRef}
            type="button"
            aria-label="Close menu"
            onClick={onClose}
            className={buttonClass({ variant: "ghost", size: "icon", className: "rounded-full" })}
          >
            <X className="h-5 w-5" />
          </button>
        </div>
        <nav aria-label="Main" className="flex-1 overflow-y-auto">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={onClose}
              aria-current={pathname === link.href ? "page" : undefined}
              className={cn(
                "flex h-11 items-center rounded-lg px-3 text-[15px] font-semibold hover:bg-muted",
                link.nested && "pl-7 font-medium",
                pathname === link.href ? "text-foreground" : "text-muted-foreground"
              )}
            >
              {link.label}
            </Link>
          ))}
        </nav>
        <div className="mt-3 border-t border-border pt-3 sm:hidden">{children}</div>
      </div>
    </div>
  );
}
