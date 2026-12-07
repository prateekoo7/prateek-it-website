"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, MessageCircle, Phone, X } from "lucide-react";
import { buildWhatsAppUrl, siteConfig } from "@/content/site";
import { hiContent } from "@/content/hi";
import { useLocale } from "@/lib/i18n";
import { BrandMark } from "./BrandLogo";
import { LanguageToggle } from "./LanguageToggle";
import { ThemeToggle } from "./ThemeToggle";

function getContextWhatsAppMessage(pathname: string): string {
  if (pathname.startsWith("/services/website-development")) {
    return siteConfig.whatsappMessages.website;
  }
  if (pathname.startsWith("/services/mobile-app-development")) {
    return siteConfig.whatsappMessages.mobileApp;
  }
  if (pathname.startsWith("/services/seo")) {
    return siteConfig.whatsappMessages.seo;
  }
  if (pathname.startsWith("/services/digital-marketing")) {
    return siteConfig.whatsappMessages.marketing;
  }
  if (pathname.startsWith("/pricing")) {
    return siteConfig.whatsappMessages.pricing;
  }
  return siteConfig.whatsappMessages.general;
}

const navLabelMapHi: Record<string, string> = {
  "/services": hiContent.nav.services,
  "/pricing": hiContent.nav.plans,
  "/faq": hiContent.nav.faq,
  "/about": hiContent.nav.about,
  "/contact": hiContent.nav.contact,
};

export function SiteHeader() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const { locale } = useLocale();
  const isHi = locale === "hi";
  const whatsappUrl = buildWhatsAppUrl(getContextWhatsAppMessage(pathname));

  return (
    <header className="sticky top-0 z-40 border-b border-[var(--line)] bg-[var(--bg)]">
      <div className="mx-auto flex h-16 max-w-[1180px] 2xl:max-w-[1260px] items-center justify-between gap-2 px-3 sm:gap-4 sm:px-6">
        <Link
          href="/"
          className="flex items-center gap-2.5 rounded-md py-1 text-[var(--text)] transition-opacity hover:opacity-90 sm:gap-3"
        >
          <BrandMark className="h-8 w-8 shrink-0 shadow-[var(--shadow-sm)] sm:h-9 sm:w-9" />
          <span className="flex flex-col leading-none">
            <span className="text-[15px] font-extrabold tracking-tight text-[var(--text)] sm:text-[16px]">
              {siteConfig.brandName}
            </span>
            <span className="mt-0.5 hidden font-mono text-[10px] font-medium uppercase tracking-wider text-[var(--muted)] sm:inline">
              {isHi ? hiContent.brand.studioSub : "IT Studio"}
            </span>
          </span>
        </Link>

        <nav aria-label="Primary" className="hidden items-center gap-1 lg:flex">
          {siteConfig.navigation.map((item) => {
            const active =
              pathname === item.href ||
              (item.href !== "/" && pathname.startsWith(`${item.href}/`));
            const label = isHi ? navLabelMapHi[item.href] || item.label : item.label;
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={`rounded-lg px-3 py-1.5 text-sm font-semibold transition-all active:translate-y-[1px] ${
                  active
                    ? "bg-[var(--accent-soft)] text-[var(--accent-soft-text)] shadow-[inset_0_0_0_1px_var(--accent)]"
                    : "text-[var(--muted)] hover:bg-[var(--surface)] hover:text-[var(--text)]"
                }`}
              >
                {label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-1.5 sm:gap-2">
          <LanguageToggle />
          <ThemeToggle />

          <a
            href={siteConfig.phoneHref}
            className="btn-secondary hidden h-9 px-3 text-sm sm:inline-flex"
          >
            <Phone className="h-3.5 w-3.5 text-[var(--accent)]" aria-hidden="true" />
            <span>{isHi ? hiContent.nav.call : "Call"}</span>
          </a>

          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary hidden h-9 px-3.5 text-sm sm:inline-flex"
          >
            <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{hiContent.nav.whatsapp}</span>
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation"
            aria-label={
              mobileOpen
                ? isHi
                  ? hiContent.nav.closeMenu
                  : "Close menu"
                : isHi
                  ? hiContent.nav.openMenu
                  : "Open menu"
            }
            className="btn-secondary h-9 w-9 p-0 lg:hidden cursor-pointer"
          >
            {mobileOpen ? (
              <X className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Menu className="h-4 w-4" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <nav
          id="mobile-navigation"
          aria-label="Mobile navigation"
          className="border-t border-[var(--line)] bg-[var(--surface)] px-4 py-4 lg:hidden"
        >
          <ul className="flex flex-col gap-1">
            <li>
              <Link
                href="/"
                onClick={() => setMobileOpen(false)}
                className={`block rounded-md px-3 py-2 text-sm font-medium ${
                  pathname === "/"
                    ? "bg-[var(--accent-soft)] text-[var(--accent-soft-text)]"
                    : "text-[var(--text)] hover:bg-[var(--bg)]"
                }`}
              >
                {isHi ? hiContent.nav.home : "Home"}
              </Link>
            </li>
            {siteConfig.navigation.map((item) => {
              const active =
                pathname === item.href || pathname.startsWith(`${item.href}/`);
              const label = isHi ? navLabelMapHi[item.href] || item.label : item.label;
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className={`block rounded-md px-3 py-2 text-sm font-medium ${
                      active
                        ? "bg-[var(--accent-soft)] text-[var(--accent-soft-text)]"
                        : "text-[var(--text)] hover:bg-[var(--bg)]"
                    }`}
                  >
                    {label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
      )}
    </header>
  );
}
