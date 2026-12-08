"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { MessageCircle } from "lucide-react";
import { faqGroups, faqs } from "@/content/faq";
import { buildWhatsAppUrl, siteConfig } from "@/content/site";
import { hiContent } from "@/content/hi";
import { useLocale } from "@/lib/i18n";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { FaqAccordion } from "@/components/FaqAccordion";
import { TechBackdrop } from "@/components/TechBackdrop";

export function FaqView() {
  const { locale } = useLocale();
  const isHi = locale === "hi";
  const hi = hiContent.faq;
  const [selectedGroup, setSelectedGroup] = useState<string>("all");

  useEffect(() => {
    const syncFromHash = () => {
      const hash = window.location.hash.replace("#", "").toLowerCase();
      if (!hash) return;
      const match = faqGroups.find(
        (g) => g.toLowerCase().replace(/\s+/g, "-") === hash
      );
      if (match) {
        setSelectedGroup(match);
      }
    };

    const rafId = window.requestAnimationFrame(syncFromHash);
    window.addEventListener("hashchange", syncFromHash);
    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("hashchange", syncFromHash);
    };
  }, []);

  return (
    <>
      <section className="relative overflow-hidden border-b border-[var(--line)]">
        <TechBackdrop />
        <div className="relative z-10 mx-auto max-w-[1180px] 2xl:max-w-[1260px] px-4 py-5 sm:px-6 sm:py-7 md:py-8">
          <Breadcrumbs items={[{ label: "FAQ", labelHi: hiContent.nav.faq }]} />
          <span className="inline-block rounded-md bg-[var(--page-accent-soft)] px-2.5 py-0.5 font-mono text-xs font-semibold uppercase tracking-wider text-[var(--page-accent-text)]">
            {isHi ? hi.pageEyebrow : "Clear Answers"}
          </span>
          <h1 className="mt-2 text-2xl font-extrabold tracking-tight text-[var(--text)] sm:text-3xl md:text-4xl">
            {isHi ? hi.pageTitle : "Frequently asked questions"}
          </h1>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[var(--muted)] sm:text-base">
            {isHi
              ? hi.pageSubtitle
              : "Straight answers to every common question small-business owners ask before starting a website, mobile app or marketing project."}
          </p>

          {/* Interactive category filter tabs */}
          <div
            role="tablist"
            aria-label="FAQ categories"
            className="no-scrollbar mt-4 flex items-center gap-2 overflow-x-auto pb-1"
          >
            <button
              type="button"
              role="tab"
              aria-selected={selectedGroup === "all"}
              onClick={() => setSelectedGroup("all")}
              className={`btn-3d-chip shrink-0 px-3 py-1.5 text-xs font-semibold cursor-pointer ${
                selectedGroup === "all"
                  ? "border-[var(--accent)] bg-[var(--accent)] text-[var(--accent-fg)]"
                  : "bg-[var(--surface)] text-[var(--text)] hover:border-[var(--page-accent)]"
              }`}
            >
              {isHi ? `सभी (${faqs.length})` : `All (${faqs.length})`}
            </button>
            {faqGroups.map((group) => {
              const active = selectedGroup === group;
              return (
                <button
                  key={group}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedGroup(group)}
                  className={`btn-3d-chip shrink-0 px-3 py-1.5 text-xs font-semibold cursor-pointer ${
                    active
                      ? "border-[var(--accent)] bg-[var(--accent)] text-[var(--accent-fg)]"
                      : "bg-[var(--surface)] text-[var(--text)] hover:border-[var(--page-accent)]"
                  }`}
                >
                  {isHi ? hi.groupNames[group] || group : group}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-[1180px] 2xl:max-w-[1260px] px-4 py-5 sm:px-6 sm:py-7 md:py-8">
        <div className="space-y-6">
          {faqGroups.map((group) => {
            const visible = selectedGroup === "all" || selectedGroup === group;
            const groupFaqs = faqs
              .filter((f) => f.group === group)
              .map((f) => {
                if (!isHi) return f;
                const t = hi.items[f.id];
                return t ? { ...f, question: t.question, answer: t.answer } : f;
              });
            const anchorId = group.toLowerCase().replace(/\s+/g, "-");
            return (
              <section
                key={group}
                id={anchorId}
                aria-hidden={!visible}
                className={visible ? "panel-swap scroll-mt-24" : "hidden"}
              >
                <h2 className="mb-2.5 text-lg font-bold tracking-tight text-[var(--text)] sm:text-xl">
                  {isHi ? hi.groupNames[group] || group : group}
                </h2>
                <FaqAccordion
                  items={groupFaqs}
                  defaultOpenFirst={selectedGroup === group}
                />
              </section>
            );
          })}
        </div>

        <div className="mt-7 rounded-xl border border-[var(--line)] bg-[var(--surface)] p-5 sm:flex sm:items-center sm:justify-between sm:p-6">
          <div>
            <h2 className="text-lg font-bold text-[var(--text)] sm:text-xl">
              {isHi ? hi.bottomTitle : "Still have a question"}
            </h2>
            <p className="mt-1 text-xs text-[var(--muted)] sm:text-sm">
              {isHi
                ? hi.bottomSub
                : "Ask directly on WhatsApp or call in Hindi, Hinglish or English."}
            </p>
          </div>
          <div className="mt-3 flex flex-wrap gap-2.5 sm:mt-0">
            <a
              href={buildWhatsAppUrl(siteConfig.whatsappMessages.general)}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary h-9 px-4 text-xs sm:text-sm"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              <span>{isHi ? hi.bottomWhatsapp : "Ask on WhatsApp"}</span>
            </a>
            <Link
              href="/contact"
              className="btn-secondary h-9 px-4 text-xs sm:text-sm"
            >
              <span>{isHi ? hi.bottomContact : "Contact page"}</span>
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
