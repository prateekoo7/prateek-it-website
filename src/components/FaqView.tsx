"use client";

import Link from "next/link";
import { MessageCircle } from "lucide-react";
import { faqGroups, faqs } from "@/content/faq";
import { buildWhatsAppUrl, siteConfig } from "@/content/site";
import { hiContent } from "@/content/hi";
import { useLocale } from "@/lib/i18n";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { FaqAccordion } from "@/components/FaqAccordion";
import { TechBackdrop } from "@/components/TechBackdrop";
import { Reveal } from "@/components/Reveal";

export function FaqView() {
  const { locale } = useLocale();
  const isHi = locale === "hi";
  const hi = hiContent.faq;

  return (
    <>
      <section className="relative overflow-hidden border-b border-[var(--line)]">
        <TechBackdrop />
        <div className="relative z-10 mx-auto max-w-[1180px] 2xl:max-w-[1260px] px-4 py-8 sm:px-6 md:py-11">
          <Breadcrumbs items={[{ label: "FAQ", labelHi: hiContent.nav.faq }]} />
          <span className="inline-block rounded-md bg-[var(--page-accent-soft)] px-2.5 py-1 font-mono text-xs font-semibold uppercase tracking-wider text-[var(--page-accent-text)]">
            {isHi ? hi.pageEyebrow : "Clear Answers"}
          </span>
          <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-[var(--text)] sm:text-4xl">
            {isHi ? hi.pageTitle : "Frequently asked questions"}
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-[var(--muted)] sm:text-lg">
            {isHi
              ? hi.pageSubtitle
              : "Straight answers to every common question small-business owners ask before starting a website, mobile app or marketing project."}
          </p>

          <div className="mt-6 flex flex-wrap gap-2">
            {faqGroups.map((group) => (
              <a
                key={group}
                href={`#${group.toLowerCase().replace(/\s+/g, "-")}`}
                className="btn-3d-chip bg-[var(--surface)] px-3 py-1.5 text-xs font-semibold text-[var(--text)] hover:border-[var(--page-accent)] hover:text-[var(--page-accent)]"
              >
                {isHi ? hi.groupNames[group] || group : group}
              </a>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-[1180px] 2xl:max-w-[1260px] px-4 py-9 sm:px-6 sm:py-11">
        <div className="space-y-9">
          {faqGroups.map((group) => {
            const groupFaqs = faqs
              .filter((f) => f.group === group)
              .map((f) => {
                if (!isHi) return f;
                const t = hi.items[f.id];
                return t ? { ...f, question: t.question, answer: t.answer } : f;
              });
            const anchorId = group.toLowerCase().replace(/\s+/g, "-");
            return (
              <Reveal key={group} delayMs={40}>
                <section id={anchorId} className="scroll-mt-24">
                  <h2 className="mb-4 text-xl font-bold tracking-tight text-[var(--text)] sm:text-2xl">
                    {isHi ? hi.groupNames[group] || group : group}
                  </h2>
                  <FaqAccordion items={groupFaqs} />
                </section>
              </Reveal>
            );
          })}
        </div>

        <div className="mt-10 rounded-xl border border-[var(--line)] bg-[var(--surface)] p-6 sm:flex sm:items-center sm:justify-between sm:p-8">
          <div>
            <h2 className="text-xl font-bold text-[var(--text)]">
              {isHi ? hi.bottomTitle : "Still have a question"}
            </h2>
            <p className="mt-1 text-sm text-[var(--muted)]">
              {isHi
                ? hi.bottomSub
                : "Ask directly on WhatsApp or call in Hindi, Hinglish or English."}
            </p>
          </div>
          <div className="mt-4 flex flex-wrap gap-3 sm:mt-0">
            <a
              href={buildWhatsAppUrl(siteConfig.whatsappMessages.general)}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary h-10 px-4 text-sm"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              <span>{isHi ? hi.bottomWhatsapp : "Ask on WhatsApp"}</span>
            </a>
            <Link href="/contact" className="btn-secondary h-10 px-4 text-sm">
              <span>{isHi ? hi.bottomContact : "Contact page"}</span>
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
