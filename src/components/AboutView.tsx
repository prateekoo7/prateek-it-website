"use client";

import Link from "next/link";
import { ArrowRight, Check, MessageCircle } from "lucide-react";
import { buildWhatsAppUrl, homeContent, siteConfig } from "@/content/site";
import { services } from "@/content/services";
import { hiContent } from "@/content/hi";
import { useLocale } from "@/lib/i18n";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { TechBackdrop } from "@/components/TechBackdrop";
import { ReadMoreText } from "@/components/ReadMoreText";

const enPrinciples = [
  "Speak directly with the engineer building your website or app — no middlemen.",
  "Recommend the simplest solution that fits your actual needs instead of overbuilding.",
  "Register domains, analytics and store accounts in your own business name.",
  "Write clean, maintainable code that loads fast on everyday Android phones and 4G.",
  "State realistic timelines, account ownership and deliverables upfront.",
];

export function AboutView() {
  const { locale } = useLocale();
  const isHi = locale === "hi";
  const hi = hiContent.about;

  const principles = isHi ? hi.principles : enPrinciples;
  const verifyDesc = isHi
    ? hiContent.home.verify[1].description
    : homeContent.verify[1].description;

  return (
    <>
      <section className="relative overflow-hidden border-b border-[var(--line)]">
        <TechBackdrop />
        <div className="relative z-10 mx-auto max-w-[1180px] 2xl:max-w-[1260px] px-4 py-5 sm:px-6 sm:py-7 md:py-8">
          <Breadcrumbs
            items={[{ label: "About", labelHi: hiContent.nav.about }]}
          />
          <p className="inline-block rounded-md bg-[var(--page-accent-soft)] px-2.5 py-0.5 font-mono text-xs font-semibold uppercase tracking-wider text-[var(--page-accent-text)]">
            {isHi ? hi.eyebrow : siteConfig.roleTitle}
          </p>
          <h1 className="mt-2 text-2xl font-extrabold tracking-tight text-[var(--text)] sm:text-3xl md:text-4xl">
            {isHi ? hi.title : "Independent IT engineering for growing businesses"}
          </h1>
          <div className="mt-2 max-w-2xl">
            <ReadMoreText
              text={
                isHi
                  ? hi.subtitle
                  : `I am ${siteConfig.brandName}, an independent website, mobile app and search engineer. I help small and growing businesses build fast, trustworthy digital systems without agency overhead or technical confusion.`
              }
              lines={2}
              minChars={130}
              className="text-sm leading-relaxed text-[var(--muted)] sm:text-base"
            />
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-[1180px] 2xl:max-w-[1260px] px-4 py-5 sm:px-6 sm:py-7 md:py-8">
        <div className="grid gap-5 lg:grid-cols-12">
          <div className="space-y-4 lg:col-span-7">
            <article className="rounded-xl border border-[var(--line)] bg-[var(--surface)] p-5 sm:p-6">
              <h2 className="text-lg font-bold text-[var(--text)] sm:text-xl">
                {isHi
                  ? hi.whyTitle
                  : "Why small businesses choose working directly"}
              </h2>
              <div className="mt-2 space-y-2">
                <ReadMoreText
                  text={
                    isHi
                      ? hi.whyP1
                      : "Many shop owners, clinics and institutes end up with either slow templates they cannot update or vague agency setups with unclear results. Working directly with one accountable engineer means your requirements do not get lost between a salesperson and a developer."
                  }
                  lines={2}
                  minChars={110}
                  className="text-xs leading-relaxed text-[var(--muted)] sm:text-sm"
                />
                <ReadMoreText
                  text={
                    isHi
                      ? hi.whyP2
                      : "Every project starts with a plain-language conversation in Hindi, Hinglish or English. Before starting, you know the exact feature list, scope, expected timeline and how handover works."
                  }
                  lines={2}
                  minChars={110}
                  className="text-xs leading-relaxed text-[var(--muted)] sm:text-sm"
                />
              </div>
            </article>

            <article className="rounded-xl border border-[var(--line)] bg-[var(--surface)] p-5 sm:p-6">
              <h2 className="text-lg font-bold text-[var(--text)] sm:text-xl">
                {isHi ? hi.howTitle : "How every project is handled"}
              </h2>
              <ul className="mt-3 space-y-2 text-xs leading-relaxed text-[var(--text)] sm:text-sm">
                {principles.map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <Check
                      className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--accent)] sm:h-4 sm:w-4"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </article>
          </div>

          <div className="space-y-4 lg:col-span-5">
            <article className="rounded-xl border border-[var(--line)] bg-[var(--surface)] p-5">
              <h2 className="text-base font-bold text-[var(--text)] sm:text-lg">
                {isHi ? hi.coreTitle : "Core services offered"}
              </h2>
              <p className="mt-1.5 text-xs leading-relaxed text-[var(--muted)] sm:text-sm">
                {isHi
                  ? hi.coreSub
                  : "Everything from a fast static business profile to mobile apps and ongoing search visibility."}
              </p>
              <ul className="mt-3 grid gap-1.5 text-sm sm:grid-cols-2 lg:grid-cols-1">
                {services.map((s) => {
                  const sHi = hiContent.services.items[s.slug];
                  return (
                    <li key={s.slug}>
                      <Link
                        href={s.href}
                        className="inline-flex items-center gap-1.5 font-medium text-[var(--text)] hover:text-[var(--accent)]"
                      >
                        <span>{isHi && sHi ? sHi.title : s.title}</span>
                        <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </article>

            <article className="rounded-xl border border-[var(--line)] bg-[var(--surface)] p-5">
              <h2 className="text-base font-bold text-[var(--text)] sm:text-lg">
                {isHi ? hi.verifyTitle : "Verifiable engineering quality"}
              </h2>
              <div className="mt-1.5">
                <ReadMoreText
                  text={verifyDesc}
                  lines={2}
                  minChars={100}
                  className="text-xs leading-relaxed text-[var(--muted)] sm:text-sm"
                />
              </div>
              <div className="mt-4 flex flex-wrap gap-2">
                <a
                  href={buildWhatsAppUrl(siteConfig.whatsappMessages.general)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary h-9 flex-1 px-3.5 text-xs sm:text-sm"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  <span>{isHi ? hi.ctaWhatsapp : "Message on WhatsApp"}</span>
                </a>
                <Link
                  href="/pricing"
                  className="btn-secondary h-9 flex-1 px-3.5 text-xs sm:text-sm"
                >
                  <span>{isHi ? hi.ctaPlans : "View plans & features"}</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </article>
          </div>
        </div>
      </section>
    </>
  );
}
