"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, Check, MessageCircle, ShieldCheck } from "lucide-react";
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

const stepBadgeStyles = [
  "border-[var(--accent)] bg-[var(--accent-soft)] text-[var(--accent-soft-text)]",
  "border-[var(--secondary)] bg-[var(--secondary-soft)] text-[var(--secondary-text)]",
  "border-[var(--warm)] bg-[var(--warm-soft)] text-[var(--warm-text)]",
  "border-[var(--secondary)] bg-[var(--secondary-soft)] text-[var(--secondary-text)]",
  "border-[var(--accent)] bg-[var(--accent-soft)] text-[var(--accent-soft-text)]",
];

const verifyAccentStyles = [
  "border-l-4 border-l-[var(--accent)]",
  "border-l-4 border-l-[var(--secondary)]",
  "border-l-4 border-l-[var(--warm)]",
  "border-l-4 border-l-[var(--accent)]",
];

export function AboutView() {
  const { locale } = useLocale();
  const isHi = locale === "hi";
  const hi = hiContent.about;
  const hiHome = hiContent.home;
  const [studioTab, setStudioTab] = useState<"process" | "verify">("process");

  const principles = isHi ? hi.principles : enPrinciples;
  const verifyDesc = isHi
    ? hiHome.verify[1].description
    : homeContent.verify[1].description;
  const processSteps = isHi ? hiHome.process : homeContent.process;
  const verifyItems = isHi ? hiHome.verify : homeContent.verify;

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

      {/* Interactive 5-Step Process & Proof Tabs (moved cleanly from Home) */}
      <section className="border-t border-[var(--line)] bg-[var(--surface-tint)]/75">
        <div className="mx-auto max-w-[1180px] 2xl:max-w-[1260px] px-4 py-5 sm:px-6 sm:py-7 md:py-8">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <span className="inline-block rounded-md bg-[var(--secondary-soft)] px-2.5 py-0.5 font-mono text-xs font-semibold uppercase tracking-wider text-[var(--secondary-text)]">
                {isHi ? hiHome.processSection.eyebrow : "Process & Proof"}
              </span>
              <h2 className="mt-1.5 text-xl font-bold tracking-tight text-[var(--text)] sm:text-2xl">
                {isHi
                  ? hiHome.processSection.title
                  : "Step-by-step workflow & what you can verify"}
              </h2>
            </div>
            <div
              role="tablist"
              aria-label="Work process and verification"
              className="flex flex-wrap gap-2"
            >
              <button
                type="button"
                role="tab"
                id="tab-about-process"
                aria-selected={studioTab === "process"}
                aria-controls="panel-about-process"
                onClick={() => setStudioTab("process")}
                className={`btn-3d-chip px-3.5 py-1.5 text-xs font-semibold sm:text-sm cursor-pointer ${
                  studioTab === "process"
                    ? "border-[var(--accent)] bg-[var(--accent)] text-[var(--accent-fg)]"
                    : "bg-[var(--surface)] text-[var(--text)] hover:border-[var(--accent)]"
                }`}
              >
                {isHi ? "काम करने का तरीका (5)" : "How I Work (5)"}
              </button>
              <button
                type="button"
                role="tab"
                id="tab-about-verify"
                aria-selected={studioTab === "verify"}
                aria-controls="panel-about-verify"
                onClick={() => setStudioTab("verify")}
                className={`btn-3d-chip px-3.5 py-1.5 text-xs font-semibold sm:text-sm cursor-pointer ${
                  studioTab === "verify"
                    ? "border-[var(--accent)] bg-[var(--accent)] text-[var(--accent-fg)]"
                    : "bg-[var(--surface)] text-[var(--text)] hover:border-[var(--accent)]"
                }`}
              >
                {isHi ? hiHome.verifySection.title : "What You Can Verify (4)"}
              </button>
            </div>
          </div>

          <div
            id="panel-about-process"
            role="tabpanel"
            aria-labelledby="tab-about-process"
            aria-hidden={studioTab !== "process"}
            className={studioTab === "process" ? "panel-swap mt-4" : "hidden"}
          >
            <ol className="grid gap-3.5 md:grid-cols-2 lg:grid-cols-3">
              {processSteps.map((item, idx) => (
                <li
                  key={item.step}
                  className="flex gap-3 rounded-xl border border-[var(--line)] bg-[var(--surface)] p-4 shadow-[var(--shadow-sm)]"
                >
                  <span
                    className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full border font-mono text-xs font-bold ${
                      stepBadgeStyles[idx % stepBadgeStyles.length]
                    }`}
                  >
                    {item.step}
                  </span>
                  <div className="min-w-0">
                    <h3 className="text-sm font-bold text-[var(--text)] sm:text-base">
                      {item.title}
                    </h3>
                    <p className="mt-0.5 text-xs font-semibold text-[var(--text)]/90">
                      {item.summary}
                    </p>
                    <div className="mt-1">
                      <ReadMoreText
                        text={item.detail}
                        lines={2}
                        minChars={80}
                        className="text-xs leading-relaxed text-[var(--muted)]"
                      />
                    </div>
                  </div>
                </li>
              ))}
              <li className="flex flex-col justify-between rounded-xl border border-dashed border-[var(--accent)]/50 bg-[var(--surface)] p-4">
                <div>
                  <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[var(--accent)]">
                    {isHi ? "प्रोजेक्ट प्लानिंग" : "Next Step"}
                  </span>
                  <h3 className="mt-1 text-base font-bold text-[var(--text)]">
                    {isHi
                      ? "अपना प्रोजेक्ट स्कोप कन्फ़र्म करें"
                      : "Ready to scope your features?"}
                  </h3>
                </div>
                <Link
                  href="/contact"
                  className="mt-3 inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-[var(--accent)] hover:underline"
                >
                  <span>{isHi ? "सीधे बात करें" : "Start a conversation"}</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </li>
            </ol>
          </div>

          <div
            id="panel-about-verify"
            role="tabpanel"
            aria-labelledby="tab-about-verify"
            aria-hidden={studioTab !== "verify"}
            className={studioTab === "verify" ? "panel-swap mt-4" : "hidden"}
          >
            <div className="grid gap-3.5 md:grid-cols-2">
              {verifyItems.map((item, idx) => (
                <article
                  key={item.title}
                  className={`rounded-xl border border-[var(--line)] bg-[var(--surface)] p-4 shadow-[var(--shadow-sm)] ${
                    verifyAccentStyles[idx % verifyAccentStyles.length]
                  }`}
                >
                  <div className="flex items-start gap-2.5">
                    <ShieldCheck
                      className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent)]"
                      aria-hidden="true"
                    />
                    <div className="min-w-0">
                      <h3 className="text-sm font-bold text-[var(--text)] sm:text-base">
                        {item.title}
                      </h3>
                      <div className="mt-1">
                        <ReadMoreText
                          text={item.description}
                          lines={2}
                          minChars={90}
                          className="text-xs leading-relaxed text-[var(--muted)] sm:text-sm"
                        />
                      </div>
                      <p className="mt-2 rounded-lg border border-[var(--line)] bg-[var(--bg)] px-2.5 py-1.5 text-xs text-[var(--text)]">
                        <span className="font-mono font-semibold text-[var(--secondary)]">
                          {isHi
                            ? hiHome.verifySection.howToCheckLabel
                            : "How to check: "}
                        </span>
                        {item.howToCheck}
                      </p>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
