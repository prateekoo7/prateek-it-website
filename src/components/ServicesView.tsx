"use client";

import Link from "next/link";
import { ArrowRight, Check, MessageCircle } from "lucide-react";
import { services } from "@/content/services";
import { buildWhatsAppUrl } from "@/content/site";
import { hiContent } from "@/content/hi";
import { useLocale } from "@/lib/i18n";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { ServiceVisual } from "@/components/ServiceVisual";
import { TechBackdrop } from "@/components/TechBackdrop";
import { ReadMoreText } from "@/components/ReadMoreText";

export function ServicesView() {
  const { locale } = useLocale();
  const isHi = locale === "hi";
  const hi = hiContent.services;

  return (
    <>
      <section className="relative overflow-hidden border-b border-[var(--line)]">
        <TechBackdrop />
        <div className="relative z-10 mx-auto max-w-[1180px] 2xl:max-w-[1260px] px-4 py-5 sm:px-6 sm:py-7 md:py-8">
          <Breadcrumbs
            items={[{ label: "Services", labelHi: hiContent.nav.services }]}
          />
          <span className="inline-block rounded-md bg-[var(--page-accent-soft)] px-2.5 py-0.5 font-mono text-xs font-semibold uppercase tracking-wider text-[var(--page-accent-text)]">
            {isHi ? hi.pageEyebrow : "Engineering & Growth Capabilities"}
          </span>
          <h1 className="mt-2 text-2xl font-extrabold tracking-tight text-[var(--text)] sm:text-3xl md:text-4xl">
            {isHi ? hi.pageTitle : "IT services for growing businesses"}
          </h1>
          <div className="mt-2 max-w-2xl">
            <ReadMoreText
              text={
                isHi
                  ? hi.pageSubtitle
                  : "Practical websites, mobile apps, search optimization and paid advertising built around clear features, full account ownership and direct engineering support."
              }
              lines={2}
              minChars={130}
              className="text-sm leading-relaxed text-[var(--muted)] sm:text-base"
            />
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-[1180px] 2xl:max-w-[1260px] px-4 py-5 sm:px-6 sm:py-7 md:py-8">
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {services.map((service, idx) => {
            const sHi = hi.items[service.slug];
            const deliverables =
              isHi && sHi ? sHi.deliverables : service.deliverables;
            const isTrailingFull = idx === services.length - 1;

            return (
              <article
                key={service.slug}
                className={`card-interactive flex h-full flex-col justify-between p-4 sm:p-5 ${
                  isTrailingFull
                    ? "lg:col-span-3 lg:flex-row lg:items-center lg:gap-6"
                    : ""
                }`}
              >
                <div
                  className={
                    isTrailingFull
                      ? "lg:flex lg:flex-1 lg:items-center lg:gap-5"
                      : ""
                  }
                >
                  <div className={isTrailingFull ? "lg:w-[270px] shrink-0" : ""}>
                    <ServiceVisual id={service.id} />
                  </div>

                  <div className={isTrailingFull ? "mt-3 lg:mt-0 lg:flex-1" : "mt-3"}>
                    <div className="flex flex-wrap items-center gap-2">
                      <h2 className="text-lg font-bold tracking-tight text-[var(--text)] sm:text-xl">
                        {isHi && sHi ? sHi.title : service.title}
                      </h2>
                      <span className="rounded-md border border-[var(--line)] bg-[var(--bg)] px-2 py-0.5 font-mono text-[11px] font-medium text-[var(--accent)]">
                        {isHi && sHi ? sHi.scopeBadge : service.scopeBadge}
                      </span>
                    </div>
                    <div className="mt-1.5">
                      <ReadMoreText
                        text={isHi && sHi ? sHi.summary : service.summary}
                        lines={2}
                        minChars={95}
                        className="text-xs leading-relaxed text-[var(--muted)] sm:text-sm"
                      />
                    </div>
                    <ul className="mt-3 grid gap-1.5 text-xs text-[var(--text)] sm:grid-cols-2">
                      {deliverables.slice(0, 4).map((item) => (
                        <li key={item} className="flex items-start gap-1.5">
                          <Check
                            className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--accent)]"
                            aria-hidden="true"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div
                  className={
                    isTrailingFull
                      ? "mt-3 flex flex-wrap gap-2 border-t border-[var(--line)] pt-3 lg:mt-0 lg:w-[210px] lg:shrink-0 lg:flex-col lg:border-t-0 lg:pt-0"
                      : "mt-4 flex flex-wrap gap-2 border-t border-[var(--line)] pt-3"
                  }
                >
                  <Link
                    href={service.href}
                    className="btn-primary h-9 flex-1 px-3.5 text-xs sm:text-sm"
                  >
                    <span>
                      {isHi ? hi.ctaSeeDetails : "See Features & Details"}
                    </span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                  <a
                    href={buildWhatsAppUrl(service.whatsappMessage)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-secondary h-9 flex-1 px-3.5 text-xs sm:text-sm"
                  >
                    <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{isHi ? hi.ctaWhatsapp : "Chat on WhatsApp"}</span>
                  </a>
                </div>
              </article>
            );
          })}
        </div>
      </section>
    </>
  );
}
