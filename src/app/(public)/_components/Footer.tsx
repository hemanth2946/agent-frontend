import Link from "next/link";
import { getSiteSettings } from "@/services/site-settings";
import { Logo } from "@/ui/brand/Logo";

export async function Footer() {
  const settings = await getSiteSettings();

  return (
    <footer className="border-border border-t">
      <div className="agency-container flex flex-wrap items-start justify-between gap-8 py-10">
        <div className="space-y-3">
          <Link href="/" className="inline-flex">
            <Logo size="sm" />
          </Link>
          <p className="text-muted-foreground text-sm">{settings.footerLine}</p>
        </div>
        <nav className="flex flex-wrap gap-4 text-sm" aria-label="Footer navigation">
          {settings.nav.map(({ href, label }) => (
            <Link key={href} href={href}>
              {label}
            </Link>
          ))}
        </nav>
        <a
          className="text-muted-foreground text-sm underline underline-offset-4"
          href={`mailto:${settings.email}`}
        >
          {settings.email}
        </a>
      </div>
    </footer>
  );
}
