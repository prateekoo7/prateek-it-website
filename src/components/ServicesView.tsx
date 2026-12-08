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
import { Reveal } from "@/components/Reveal";

export function ServicesView() {
  const { locale } = useLocale();
  const isHi = locale === "hi";
  const hi = hiContent.services;

  return (
    <>
      <section className="relative overflow-hidden border-b border-[var(--line)]">
        <TechBackdrop />
        <div className="relative z-10 mx-auto max-w-[1180px] 2xl:max-w-[1260px] px-4 py-8 sm:px-6 md:py-11">
          <Breadcrumbs
            items={[{ label: "Services", labelHi: hiContent.nav.services }]}
          />
          <span className="inline-block rounded-md bg-[var(--page-accent-soft)] px-2.5 py-1 font-mono text-xs font-semibold uppercase tracking-wider text-[var(--page-accent-text)]">
            {isHi ? hi.pageEyebrow : "Engineering & Growth Capabilities"}
          </span>
          <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-[var(--text)] sm:text-4xl">
            {isHi ? hi.pageTitle : "IT services for growing businesses"}
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-[var(--muted)] sm:text-lg">
            {isHi
              ? hi.pageSubtitle
              : "Practical websites, mobile apps, search optimization and paid advertising built around clear features, full account ownership and direct engineering support."}
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-[1180px] 2xl:max-w-[1260px] px-4 py-9 sm:px-6 sm:py-11">
        <div className="space-y-6">
          {services.map((service, idx) => {
            const sHi = hi.items[service.slug];
            const deliverables =
              isHi && sHi ? sHi.deliverables : service.deliverables;

            return (
              <Reveal key={service.slug} delayMs={idx * 60}>
                <article className="card-interactive p-6 sm:p-8">
                  <div className="grid gap-6 lg:grid-cols-12 lg:items-center">
                    <div className="lg:col-span-4">
                      <ServiceVisual id={service.id} />
                    </div>

                    <div className="lg:col-span-5">
                      <div className="flex flex-wrap items-center gap-2.5">
                        <h2 className="text-2xl font-bold tracking-tight text-[var(--text)]">
                          {isHi && sHi ? sHi.title : service.title}
                        </h2>
                        <span className="rounded-md border border-[var(--line)] bg-[var(--bg)] px-2.5 py-0.5 font-mono text-xs font-medium text-[var(--accent)]">
                          {isHi && sHi ? sHi.scopeBadge : service.scopeBadge}
                        </span>
                      </div>
                      <p className="mt-2 text-sm leading-relaxed text-[var(--muted)] sm:text-base">
                        {isHi && sHi ? sHi.summary : service.summary}
                      </p>
                      <ul className="mt-4 grid gap-2 text-sm text-[var(--text)] sm:grid-cols-2">
                        {deliverables.slice(0, 4).map((item) => (
                          <li key={item} className="flex items-start gap-2">
                            <Check
                              className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent)]"
                              aria-hidden="true"
                            />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="flex flex-col gap-2.5 sm:flex-row lg:col-span-3 lg:flex-col">
                      <Link
                        href={service.href}
                        className="btn-primary h-10 px-4 text-sm"
                      >
                        <span>
                          {isHi ? hi.ctaSeeDetails : "See Features & Details"}
                        </span>
                        <ArrowRight className="h-4 w-4" aria-hidden="true" />
                      </Link>
                      <a
                        href={buildWhatsAppUrl(service.whatsappMessage)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-secondary h-10 px-4 text-sm"
                      >
                        <MessageCircle className="h-4 w-4" aria-hidden="true" />
                        <span>
                          {isHi ? hi.ctaWhatsapp : "Chat on WhatsApp"}
                        </span>
                      </a>
                    </div>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </section>
    </>
  );
}
