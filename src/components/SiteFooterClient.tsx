"use client";

import Link from "next/link";
import { Mail, MessageCircle, Phone } from "lucide-react";
import { buildWhatsAppUrl, siteConfig } from "@/content/site";
import { services } from "@/content/services";
import { hiContent } from "@/content/hi";
import { useLocale } from "@/lib/i18n";
import { BrandMark } from "./BrandLogo";
import { CopyButton } from "./CopyButton";

export function SiteFooterClient({
  yearNode,
}: {
  yearNode: React.ReactNode;
}) {
  const { locale } = useLocale();
  const isHi = locale === "hi";

  return (
    <footer className="relative z-10 border-t border-[var(--line)] bg-[var(--surface)]/95 pb-20 md:pb-10">
      <div className="mx-auto max-w-[1180px] 2xl:max-w-[1260px] px-4 py-12 sm:px-6">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <div className="flex items-center gap-3">
              <BrandMark className="h-9 w-9 shrink-0" />
              <div>
                <p className="text-base font-extrabold tracking-tight text-[var(--text)]">
                  {siteConfig.brandName}
                </p>
                <p className="font-mono text-[11px] text-[var(--muted)]">
                  {isHi ? hiContent.brand.roleTitle : siteConfig.roleTitle}
                </p>
              </div>
            </div>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-[var(--muted)]">
              {isHi
                ? hiContent.footer.summary
                : "Websites, mobile apps, SEO and digital marketing for growing businesses. Clear feature scope, direct engineering and full code ownership."}
            </p>
          </div>

          <div className="lg:col-span-3">
            <h2 className="font-mono text-xs font-semibold uppercase tracking-wider text-[var(--muted)]">
              {isHi ? hiContent.footer.servicesHeading : "Services"}
            </h2>
            <ul className="mt-3 space-y-2 text-sm">
              {services.map((service) => (
                <li key={service.slug}>
                  <Link
                    href={service.href}
                    className="text-[var(--text)] transition-colors hover:text-[var(--accent)]"
                  >
                    {isHi
                      ? hiContent.services.items[service.slug]?.title ??
                        service.title
                      : service.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-2">
            <h2 className="font-mono text-xs font-semibold uppercase tracking-wider text-[var(--muted)]">
              {isHi ? hiContent.footer.pagesHeading : "Pages"}
            </h2>
            <ul className="mt-3 space-y-2 text-sm">
              <li>
                <Link
                  href="/pricing"
                  className="text-[var(--text)] transition-colors hover:text-[var(--accent)]"
                >
                  {isHi ? hiContent.footer.plansLink : "Plans & Features"}
                </Link>
              </li>
              <li>
                <Link
                  href="/faq"
                  className="text-[var(--text)] transition-colors hover:text-[var(--accent)]"
                >
                  {isHi
                    ? hiContent.footer.faqLink
                    : "Frequently Asked Questions"}
                </Link>
              </li>
              <li>
                <Link
                  href="/about"
                  className="text-[var(--text)] transition-colors hover:text-[var(--accent)]"
                >
                  {isHi ? hiContent.footer.aboutLink : "About"}
                </Link>
              </li>
              <li>
                <Link
                  href="/contact"
                  className="text-[var(--text)] transition-colors hover:text-[var(--accent)]"
                >
                  {isHi ? hiContent.footer.contactLink : "Contact"}
                </Link>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h2 className="font-mono text-xs font-semibold uppercase tracking-wider text-[var(--muted)]">
              {isHi ? hiContent.footer.contactHeading : "Direct Contact"}
            </h2>
            <ul className="mt-3 space-y-3 text-sm">
              <li className="flex flex-wrap items-center gap-2">
                <Phone
                  className="h-4 w-4 shrink-0 text-[var(--accent)]"
                  aria-hidden="true"
                />
                <a
                  href={siteConfig.phoneHref}
                  className="font-medium text-[var(--text)] hover:text-[var(--accent)]"
                >
                  {siteConfig.phone}
                </a>
                <CopyButton
                  value={siteConfig.phone}
                  label="phone number"
                  className="hidden sm:inline-flex"
                />
              </li>
              <li className="flex items-center gap-2">
                <Mail
                  className="h-4 w-4 shrink-0 text-[var(--accent)]"
                  aria-hidden="true"
                />
                <a
                  href={siteConfig.emailHref}
                  title={siteConfig.email}
                  className="min-w-0 truncate text-[13px] font-medium text-[var(--text)] hover:text-[var(--accent)]"
                >
                  {siteConfig.email}
                </a>
                <CopyButton
                  value={siteConfig.email}
                  label="email address"
                  className="hidden sm:inline-flex"
                />
              </li>
              <li className="flex items-center gap-2">
                <MessageCircle
                  className="h-4 w-4 shrink-0 text-[var(--accent)]"
                  aria-hidden="true"
                />
                <a
                  href={buildWhatsAppUrl(siteConfig.whatsappMessages.general)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-medium text-[var(--text)] hover:text-[var(--accent)]"
                >
                  {isHi ? hiContent.footer.whatsappLink : "Message on WhatsApp"}
                </a>
              </li>
            </ul>
            <p className="mt-4 text-xs text-[var(--muted)]">
              {isHi
                ? `${hiContent.brand.workingHours}। ${hiContent.brand.languageNote}`
                : `${siteConfig.workingHours}. Available in Hindi, Hinglish and English.`}
            </p>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-3 border-t border-[var(--line)] pt-6 text-xs text-[var(--muted)] sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {yearNode} {siteConfig.brandName}.{" "}
            {isHi
              ? hiContent.footer.copyrightTail
              : "Websites, apps, SEO and digital marketing."}
          </p>
          <div className="flex flex-wrap items-center gap-5">
            <Link
              href="/privacy-policy"
              className="transition-colors hover:text-[var(--text)]"
            >
              {isHi ? hiContent.footer.privacy : "Privacy Policy"}
            </Link>
            <Link
              href="/terms"
              className="transition-colors hover:text-[var(--text)]"
            >
              {isHi ? hiContent.footer.terms : "Terms of Service"}
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
