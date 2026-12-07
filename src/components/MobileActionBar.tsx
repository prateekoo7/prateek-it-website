"use client";

import { usePathname } from "next/navigation";
import { Mail, MessageCircle, Phone } from "lucide-react";
import { buildWhatsAppUrl, siteConfig } from "@/content/site";
import { hiContent } from "@/content/hi";
import { useLocale } from "@/lib/i18n";

function getMobileWhatsAppMessage(pathname: string): string {
  if (pathname.startsWith("/pricing")) {
    return siteConfig.whatsappMessages.pricing;
  }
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
  return siteConfig.whatsappMessages.general;
}

export function MobileActionBar() {
  const pathname = usePathname();
  const { locale } = useLocale();
  const isHi = locale === "hi";
  const whatsappHref = buildWhatsAppUrl(getMobileWhatsAppMessage(pathname));

  return (
    <div
      className="fixed inset-x-0 bottom-0 z-40 border-t border-[var(--line)] bg-[var(--surface)] px-3 py-2 md:hidden"
      role="region"
      aria-label="Quick contact actions"
    >
      <div className="mx-auto grid max-w-md grid-cols-3 gap-2">
        <a
          href={siteConfig.phoneHref}
          className="btn-secondary h-10 px-2 text-xs font-semibold"
        >
          <Phone className="h-3.5 w-3.5 text-[var(--accent)]" aria-hidden="true" />
          <span>{isHi ? hiContent.nav.call : "Call"}</span>
        </a>
        <a
          href={whatsappHref}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-primary h-10 px-2 text-xs font-semibold"
        >
          <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
          <span>{hiContent.nav.whatsapp}</span>
        </a>
        <a
          href={siteConfig.emailHref}
          className="btn-secondary h-10 px-2 text-xs font-semibold"
        >
          <Mail className="h-3.5 w-3.5 text-[var(--accent)]" aria-hidden="true" />
          <span>{isHi ? hiContent.nav.email : "Email"}</span>
        </a>
      </div>
    </div>
  );
}
