"use client";

import { useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { PRODUCT_NAME } from "@/config/constants";
import { Logo } from "@/ui/brand/Logo";
import type { SiteSettings } from "@/services/site-settings";

export function NavClient({ settings }: { settings: SiteSettings }) {
  const pathname = usePathname();
  const menu = useRef<HTMLDetailsElement>(null);

  function closeMenu() {
    if (menu.current) menu.current.open = false;
  }

  function navigation() {
    return settings.nav.map(({ label, href }) => {
      const active = pathname === href || pathname.startsWith(`${href}/`);
      return (
        <Link
          key={href}
          href={href}
          aria-current={active ? "page" : undefined}
          onClick={closeMenu}
          className="text-muted-foreground hover:text-foreground aria-[current=page]:text-foreground"
        >
          {label}
        </Link>
      );
    });
  }

  return (
    <header className="border-border bg-background/95 sticky top-0 z-[var(--z-sticky)] border-b backdrop-blur">
      <a
        href="#main-content"
        className="bg-background sr-only focus:not-sr-only focus:absolute focus:top-3 focus:left-4 focus:z-50 focus:p-3"
      >
        Skip to content
      </a>
      <div className="agency-container flex min-h-20 items-center justify-between gap-5 py-3">
        <Link href="/" aria-label={`${PRODUCT_NAME} home`} onClick={closeMenu}>
          <Logo size="sm" />
        </Link>
        <nav className="hidden items-center gap-7 text-sm md:flex" aria-label="Main navigation">
          {navigation()}
        </nav>
        <Link className="agency-action hidden md:inline-flex" href="/contact">
          {settings.projectLabel}
        </Link>
        <details ref={menu} className="relative md:hidden">
          <summary className="cursor-pointer px-2 py-2">Menu</summary>
          <nav
            className="border-border bg-background absolute top-12 right-0 flex w-56 flex-col gap-4 border p-5"
            aria-label="Mobile navigation"
          >
            {navigation()}
            <Link className="agency-action" href="/contact" onClick={closeMenu}>
              {settings.projectLabel}
            </Link>
          </nav>
        </details>
      </div>
    </header>
  );
}
