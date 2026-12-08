"use client";

import Link from "next/link";
import { ArrowRight, Check, MessageCircle, MinusCircle } from "lucide-react";
import type { ServiceItem } from "@/content/services";
import { buildWhatsAppUrl } from "@/content/site";
import { faqs } from "@/content/faq";
import { hiContent } from "@/content/hi";
import { useLocale } from "@/lib/i18n";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { ServiceVisual } from "@/components/ServiceVisual";
import { TechBackdrop } from "@/components/TechBackdrop";
import { FaqAccordion } from "@/components/FaqAccordion";
import { ReadMoreText } from "@/components/ReadMoreText";

export function ServiceDetailContent({ service }: { service: ServiceItem }) {
  const { locale } = useLocale();
  const isHi = locale === "hi";
  const hi = hiContent.services;
  const sHi = hi.items[service.slug];

  const relatedFaqs = faqs
    .filter((f) => f.group === service.faqCategory)
    .map((f) => {
      if (!isHi) return f;
      const t = hiContent.faq.items[f.id];
      return t ? { ...f, question: t.question, answer: t.answer } : f;
    });

  const displayTitle = isHi && sHi ? sHi.title : service.title;
  const displayBadge = isHi && sHi ? sHi.scopeBadge : service.scopeBadge;
  const displaySummary = isHi && sHi ? sHi.summary : service.summary;
  const displayDelivery =
    isHi && sHi ? sHi.deliveryTime : service.deliveryTime;
  const displayWho = isHi && sHi ? sHi.whoItIsFor : service.whoItIsFor;
  const displayDeliverables =
    isHi && sHi ? sHi.deliverables : service.deliverables;
  const displayAvoid = isHi && sHi ? sHi.whatWeAvoid : service.whatWeAvoid;

  return (
    <>
      <section className="relative overflow-hidden border-b border-[var(--line)]">
        <TechBackdrop />
        <div className="relative z-10 mx-auto max-w-[1180px] 2xl:max-w-[1260px] px-4 py-5 sm:px-6 sm:py-7 md:py-8">
          <Breadcrumbs
            items={[
              {
                label: "Services",
                labelHi: hiContent.nav.services,
                href: "/services",
              },
              { label: service.title, labelHi: displayTitle },
            ]}
          />

          <div className="grid gap-6 md:grid-cols-12 md:items-center">
            <div className="md:col-span-7">
              <p className="inline-block rounded-md bg-[var(--page-accent-soft)] px-2.5 py-0.5 font-mono text-xs font-semibold uppercase tracking-wider text-[var(--page-accent-text)]">
                {displayBadge}
              </p>
              <h1 className="mt-2 text-2xl font-extrabold tracking-tight text-[var(--text)] sm:text-3xl md:text-4xl">
                {displayTitle}
              </h1>
              <div className="mt-2 max-w-2xl">
                <ReadMoreText
                  text={displaySummary}
                  lines={2}
                  minChars={115}
                  className="text-sm leading-relaxed text-[var(--muted)] sm:text-base"
                />
              </div>
              <p className="mt-2 font-mono text-xs text-[var(--muted)]">
                {isHi ? hi.timelinePrefix : "Typical timeline:"}{" "}
                {displayDelivery}
              </p>

              <div className="mt-4 flex flex-wrap gap-2.5">
                <a
                  href={buildWhatsAppUrl(service.whatsappMessage)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary h-10 px-4 text-xs sm:text-sm"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  <span>{isHi ? hi.ctaWhatsapp : "Chat on WhatsApp"}</span>
                </a>
                <Link href="/pricing" className="btn-secondary h-10 px-4 text-xs sm:text-sm">
                  <span>
                    {isHi ? hi.ctaComparePlans : "Compare Plans & Features"}
                  </span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>

            <div className="md:col-span-5">
              <div className="overflow-hidden rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-2 shadow-[var(--shadow-sm)]">
                <ServiceVisual id={service.id} priority />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-[1180px] 2xl:max-w-[1260px] px-4 py-5 sm:px-6 sm:py-7 md:py-8">
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          <article className="rounded-xl border border-[var(--line)] bg-[var(--surface)] p-4 sm:p-5">
            <h2 className="text-base font-bold text-[var(--text)] sm:text-lg">
              {isHi ? hi.whoTitle : "Who this is best for"}
            </h2>
            <ul className="mt-3 space-y-2 text-xs leading-relaxed text-[var(--muted)] sm:text-sm">
              {displayWho.map((point) => (
                <li key={point} className="flex items-start gap-2">
                  <Check
                    className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--accent)]"
                    aria-hidden="true"
                  />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </article>

          <article className="rounded-xl border border-[var(--line)] bg-[var(--surface)] p-4 sm:p-5">
            <h2 className="text-base font-bold text-[var(--text)] sm:text-lg">
              {isHi ? hi.whatTitle : "What you get"}
            </h2>
            <ul className="mt-3 space-y-2 text-xs leading-relaxed text-[var(--muted)] sm:text-sm">
              {displayDeliverables.map((point) => (
                <li key={point} className="flex items-start gap-2">
                  <Check
                    className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--accent)]"
                    aria-hidden="true"
                  />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </article>

          <article className="rounded-xl border border-[var(--line)] bg-[var(--surface)] p-4 sm:p-5 md:col-span-2 lg:col-span-1">
            <h2 className="text-base font-bold text-[var(--text)] sm:text-lg">
              {isHi ? hi.avoidTitle : "What we deliberately avoid"}
            </h2>
            <ul className="mt-3 space-y-2 text-xs leading-relaxed text-[var(--muted)] sm:text-sm">
              {displayAvoid.map((point) => (
                <li key={point} className="flex items-start gap-2">
                  <MinusCircle
                    className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--muted)]"
                    aria-hidden="true"
                  />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
            <div className="mt-4 border-t border-[var(--line)] pt-3">
              <p className="text-xs font-bold text-[var(--text)]">
                {isHi ? hi.techTitle : "Tools & technologies used"}
              </p>
              <div className="mt-2 flex flex-wrap gap-1.5">
                {service.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-md border border-[var(--line)] bg-[var(--bg)] px-2.5 py-0.5 font-mono text-[11px] font-medium text-[var(--accent)]"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </article>
        </div>

        {relatedFaqs.length > 0 && (
          <div className="mt-6">
            <h2 className="text-xl font-bold tracking-tight text-[var(--text)] sm:text-2xl">
              {isHi
                ? `${hi.faqPrefix} ${displayTitle}`
                : `Questions about ${service.title.toLowerCase()}`}
            </h2>
            <div className="mt-3">
              <FaqAccordion items={relatedFaqs} defaultOpenFirst={false} />
            </div>
          </div>
        )}

        <div className="mt-6 rounded-xl border border-[var(--accent)] bg-[var(--surface)] p-5 sm:flex sm:items-center sm:justify-between sm:p-6">
          <div>
            <h2 className="text-lg font-bold text-[var(--text)] sm:text-xl">
              {isHi ? hi.ctaBoxTitle : "Ready to plan your project features"}
            </h2>
            <p className="mt-1 text-xs text-[var(--muted)] sm:text-sm">
              {isHi
                ? hi.ctaBoxSub
                : "Share your requirements in Hindi, Hinglish or English."}
            </p>
          </div>
          <div className="mt-3 flex flex-wrap gap-2.5 sm:mt-0">
            <a
              href={buildWhatsAppUrl(service.whatsappMessage)}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary h-9 px-4 text-xs sm:text-sm"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              <span>{isHi ? hi.ctaWhatsapp : "WhatsApp now"}</span>
            </a>
            <Link href="/contact" className="btn-secondary h-9 px-4 text-xs sm:text-sm">
              <span>{isHi ? hi.ctaContactForm : "Contact form"}</span>
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
