"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Check,
  ChevronDown,
  Mail,
  MessageCircle,
  Phone,
  ShieldCheck,
} from "lucide-react";
import { buildWhatsAppUrl, homeContent, siteConfig } from "@/content/site";
import { services } from "@/content/services";
import { pricingTiers } from "@/content/pricing";
import { glossaryItems } from "@/content/glossary";
import { projects } from "@/content/projects";
import { testimonials } from "@/content/testimonials";
import { faqs } from "@/content/faq";
import { hiContent } from "@/content/hi";
import { useLocale } from "@/lib/i18n";
import { HeroIllustration } from "@/components/HeroIllustration";
import { TechBackdrop } from "@/components/TechBackdrop";
import { ShowcaseSection } from "@/components/ShowcaseSection";
import { PlanSelector } from "@/components/PlanSelector";
import { ServiceVisual } from "@/components/ServiceVisual";
import { PricingCard } from "@/components/PricingCard";
import { FaqAccordion } from "@/components/FaqAccordion";
import { ContactSection } from "@/components/ContactSection";
import { ReadMoreText } from "@/components/ReadMoreText";

const stepBadgeStyles = [
  "border-[var(--accent)] bg-[var(--accent-soft)] text-[var(--accent-soft-text)]",
  "border-[var(--secondary)] bg-[var(--secondary-soft)] text-[var(--secondary-text)]",
  "border-[var(--warm)] bg-[var(--warm-soft)] text-[var(--warm-text)]",
  "border-[var(--secondary)] bg-[var(--secondary-soft)] text-[var(--secondary-text)]",
  "border-[var(--accent)] bg-[var(--accent-soft)] text-[var(--accent-soft-text)]",
];

const glossaryTagStyles = [
  "bg-[var(--secondary-soft)] text-[var(--secondary-text)]",
  "bg-[var(--accent-soft)] text-[var(--accent-soft-text)]",
  "bg-[var(--warm-soft)] text-[var(--warm-text)]",
];

const verifyAccentStyles = [
  "border-l-4 border-l-[var(--accent)]",
  "border-l-4 border-l-[var(--secondary)]",
  "border-l-4 border-l-[var(--warm)]",
  "border-l-4 border-l-[var(--accent)]",
];

export function HomeView() {
  const { locale } = useLocale();
  const isHi = locale === "hi";
  const hi = hiContent.home;

  const [plansTab, setPlansTab] = useState<"plans" | "finder">("plans");
  const [studioTab, setStudioTab] = useState<"process" | "glossary" | "verify">(
    "process"
  );
  const [glossaryExpanded, setGlossaryExpanded] = useState(false);
  const [projectsExpanded, setProjectsExpanded] = useState(false);
  const [testimonialsExpanded, setTestimonialsExpanded] = useState(false);

  const websiteTiers = pricingTiers.filter((t) => t.category === "website");
  const topFaqs = faqs
    .filter((f) => f.featuredOnHome)
    .slice(0, 6)
    .map((f) => {
      if (!isHi) return f;
      const t = hiContent.faq.items[f.id];
      return t ? { ...f, question: t.question, answer: t.answer } : f;
    });

  const heroFacts = isHi ? hi.hero.facts : homeContent.hero.facts;
  const processSteps = isHi ? hi.process : homeContent.process;
  const verifyItems = isHi ? hi.verify : homeContent.verify;

  return (
    <>
      {/* 1. Hero (compact height & capped visual) */}
      <section
        id="hero"
        className="relative scroll-mt-28 overflow-hidden border-b border-[var(--line)]"
      >
        <TechBackdrop />
        <div className="relative z-10 mx-auto max-w-[1180px] 2xl:max-w-[1260px] px-4 py-5 sm:px-6 sm:py-7 md:py-8">
          <div className="grid items-center gap-6 lg:grid-cols-12 lg:gap-8">
            <div className="lg:col-span-7">
              <p className="hero-stagger-1 inline-flex items-center gap-2 rounded-full border border-[var(--line)] bg-[var(--surface)] px-3 py-0.5 font-mono text-xs font-semibold text-[var(--secondary-text)] shadow-[var(--shadow-sm)]">
                <span
                  className="h-2 w-2 rounded-full bg-[var(--accent)]"
                  aria-hidden="true"
                />
                <span>{isHi ? hi.hero.eyebrow : homeContent.hero.eyebrow}</span>
              </p>

              <h1 className="hero-stagger-2 mt-3 text-[clamp(1.75rem,3.4vw,2.55rem)] font-extrabold leading-[1.13] tracking-tight text-[var(--text)]">
                {isHi ? hi.hero.h1 : homeContent.hero.h1}
              </h1>

              <div className="hero-stagger-3 mt-2.5 max-w-xl">
                <ReadMoreText
                  text={isHi ? hi.hero.supporting : homeContent.hero.supporting}
                  lines={3}
                  minChars={170}
                  className="text-sm leading-relaxed text-[var(--muted)] sm:text-base"
                />
              </div>

              <div className="hero-stagger-4 mt-4 flex flex-wrap items-center gap-2.5">
                <a
                  href={buildWhatsAppUrl(siteConfig.whatsappMessages.general)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary h-10 px-4 text-xs sm:text-sm"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  <span>
                    {isHi ? hi.hero.ctaWhatsapp : "Chat on WhatsApp"}
                  </span>
                </a>
                <a
                  href={siteConfig.phoneHref}
                  className="btn-secondary h-10 px-3.5 text-xs sm:text-sm"
                >
                  <Phone
                    className="h-4 w-4 text-[var(--accent)]"
                    aria-hidden="true"
                  />
                  <span>{isHi ? hi.hero.ctaCall : "Call Now"}</span>
                </a>
                <a
                  href={siteConfig.emailHref}
                  className="btn-ghost h-10 px-3.5 text-xs sm:text-sm"
                >
                  <Mail
                    className="h-4 w-4 text-[var(--secondary)]"
                    aria-hidden="true"
                  />
                  <span>{isHi ? hi.hero.ctaEmail : "Send an Email"}</span>
                </a>
              </div>

              <ul className="hero-stagger-4 mt-5 flex flex-col gap-2 border-t border-[var(--line)] pt-4 text-xs font-medium text-[var(--text)] sm:flex-row sm:flex-wrap sm:gap-x-5 sm:gap-y-1.5 sm:text-sm">
                {heroFacts.map((fact, idx) => {
                  const iconColor =
                    idx === 0
                      ? "text-[var(--accent)]"
                      : idx === 1
                        ? "text-[var(--secondary)]"
                        : "text-[var(--warm)]";
                  return (
                    <li key={fact} className="flex items-center gap-1.5">
                      <Check
                        className={`h-3.5 w-3.5 shrink-0 sm:h-4 sm:w-4 ${iconColor}`}
                        aria-hidden="true"
                      />
                      <span>{fact}</span>
                    </li>
                  );
                })}
              </ul>
            </div>

            <div className="hero-stagger-3 lg:col-span-5">
              <HeroIllustration />
            </div>
          </div>
        </div>
      </section>

      {/* 2. Interactive Showcase Carousel */}
      <section
        id="showcase"
        className="scroll-mt-28 border-b border-[var(--spotlight-border)] bg-[var(--spotlight-bg)]"
      >
        <div className="mx-auto max-w-[1180px] 2xl:max-w-[1260px] px-4 py-5 sm:px-6 sm:py-7 md:py-8">
          <div className="mb-4 flex flex-col gap-3 sm:mb-5 sm:flex-row sm:items-end sm:justify-between">
            <div className="max-w-2xl">
              <span className="inline-block rounded-md border border-[var(--spotlight-border)] bg-[var(--spotlight-surface)] px-2.5 py-0.5 font-mono text-xs font-semibold uppercase tracking-wider text-[#5DCAA5]">
                {isHi ? hi.showcase.eyebrow : "Design & UI Showcase"}
              </span>
              <h2 className="mt-2 text-2xl font-bold tracking-tight text-[var(--spotlight-text)] sm:text-3xl">
                {isHi
                  ? hi.showcase.title
                  : "Websites and apps built to look trustworthy and convert"}
              </h2>
              <p className="mt-1 text-sm leading-relaxed text-[var(--spotlight-muted)]">
                {isHi
                  ? hi.showcase.subtitle
                  : "Switch between industries below to inspect the layout polish, booking flows, checkout experience and mobile screens."}
              </p>
            </div>
            <Link
              href="/contact"
              className="btn-secondary h-9 shrink-0 self-start whitespace-nowrap px-3.5 text-xs sm:self-auto"
            >
              <span>
                {isHi ? hi.showcase.cta : "Request Custom Layout"}
              </span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>
          <ShowcaseSection />
        </div>
      </section>

      {/* 3. Services summary — 3-col desktop, 2-col tablet, 1-col compact mobile */}
      <section
        id="services"
        className="scroll-mt-28 border-b border-[var(--line)] bg-[var(--surface-tint)]/75"
      >
        <div className="mx-auto max-w-[1180px] 2xl:max-w-[1260px] px-4 py-5 sm:px-6 sm:py-7 md:py-8">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div className="max-w-2xl">
              <span className="inline-block rounded-md bg-[var(--secondary-soft)] px-2.5 py-0.5 font-mono text-xs font-semibold uppercase tracking-wider text-[var(--secondary-text)]">
                {isHi ? hi.servicesSection.eyebrow : "Services"}
              </span>
              <h2 className="mt-2 text-2xl font-bold tracking-tight text-[var(--text)] sm:text-3xl">
                {isHi
                  ? hi.servicesSection.title
                  : "Four focused ways I help businesses grow online"}
              </h2>
              <p className="mt-1 text-sm leading-relaxed text-[var(--muted)]">
                {isHi
                  ? hi.servicesSection.subtitle
                  : "Every service comes with written scope, direct communication and clear deliverables."}
              </p>
            </div>
            <Link
              href="/services"
              className="btn-secondary h-9 shrink-0 self-start whitespace-nowrap px-3.5 text-xs sm:self-auto"
            >
              <span>
                {isHi ? hi.servicesSection.ctaAll : "All services"}
              </span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-5 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {services.map((service, idx) => {
              const sHi = hiContent.services.items[service.slug];
              const isTrailingFull = idx === services.length - 1;
              return (
                <article
                  key={service.slug}
                  className={`card-interactive flex h-full flex-col justify-between overflow-hidden p-4 ${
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
                    <div className={isTrailingFull ? "mt-3 lg:mt-0 lg:flex-1" : ""}>
                      <div className="mt-3 flex flex-wrap items-center justify-between gap-2 lg:mt-3">
                        <h3 className="text-lg font-bold tracking-tight text-[var(--text)]">
                          {isHi && sHi ? sHi.title : service.title}
                        </h3>
                        <span className="rounded-md bg-[var(--secondary-soft)] px-2 py-0.5 font-mono text-[11px] font-semibold text-[var(--secondary-text)]">
                          {isHi && sHi ? sHi.scopeBadge : service.scopeBadge}
                        </span>
                      </div>
                      <div className="mt-1.5">
                        <ReadMoreText
                          text={isHi && sHi ? sHi.tagline : service.tagline}
                          lines={2}
                          minChars={85}
                          className="text-xs leading-relaxed text-[var(--muted)] sm:text-sm"
                        />
                      </div>
                      <div className="mt-2.5 flex flex-wrap gap-1.5">
                        {service.technologies.slice(0, 3).map((tech) => (
                          <span
                            key={tech}
                            className="rounded border border-[var(--line)] bg-[var(--bg)] px-2 py-0.5 font-mono text-[10px] text-[var(--muted)]"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div
                    className={
                      isTrailingFull
                        ? "mt-3 border-t border-[var(--line)] pt-3 lg:mt-0 lg:shrink-0 lg:border-t-0 lg:pt-0"
                        : "mt-4 border-t border-[var(--line)] pt-3"
                    }
                  >
                    <Link
                      href={service.href}
                      className="btn-secondary h-9 px-3.5 text-xs"
                    >
                      <span>
                        {isHi && sHi
                          ? `${hi.servicesSection.explorePrefix} ${sHi.shortTitle}`
                          : `Explore ${service.shortTitle}`}
                      </span>
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </Link>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. Plans & Quick Plan Finder combined in Tabs */}
      <section
        id="plans"
        className="scroll-mt-28 mx-auto w-full max-w-[1180px] 2xl:max-w-[1260px] px-4 py-5 sm:px-6 sm:py-7 md:py-8"
      >
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-2xl">
            <span className="inline-block rounded-md bg-[var(--accent-soft)] px-2.5 py-0.5 font-mono text-xs font-semibold uppercase tracking-wider text-[var(--accent-soft-text)]">
              {isHi ? hi.plansSection.eyebrow : "Packages & Features"}
            </span>
            <h2 className="mt-2 text-2xl font-bold tracking-tight text-[var(--text)] sm:text-3xl">
              {isHi
                ? hi.plansSection.title
                : "Website plans and what is included"}
            </h2>
            <p className="mt-1 text-sm leading-relaxed text-[var(--muted)]">
              {isHi
                ? hi.plansSection.subtitle
                : "Pick a website package or answer 3 quick questions to find your exact fit."}
            </p>
          </div>
          <Link
            href="/pricing"
            className="btn-secondary h-9 shrink-0 self-start whitespace-nowrap px-3.5 text-xs sm:self-auto"
          >
            <span>
              {isHi ? hi.plansSection.ctaAll : "Compare All Plans & Features"}
            </span>
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </div>

        {/* Section Tabs */}
        <div
          role="tablist"
          aria-label="Plans and finder tabs"
          className="mt-4 inline-flex flex-wrap gap-2 rounded-xl border border-[var(--line)] bg-[var(--surface)] p-1.5"
        >
          <button
            type="button"
            role="tab"
            id="tab-website-plans"
            aria-selected={plansTab === "plans"}
            aria-controls="panel-website-plans"
            onClick={() => setPlansTab("plans")}
            className={`btn-3d-chip px-3.5 py-1.5 text-xs font-semibold sm:text-sm cursor-pointer ${
              plansTab === "plans"
                ? "border-[var(--accent)] bg-[var(--accent)] text-[var(--accent-fg)]"
                : "border-transparent bg-transparent text-[var(--text)] shadow-none hover:border-[var(--accent)]"
            }`}
          >
            {isHi ? "वेबसाइट प्लान्स (3)" : "Website Plans (3)"}
          </button>
          <button
            type="button"
            role="tab"
            id="tab-plan-finder"
            aria-selected={plansTab === "finder"}
            aria-controls="panel-plan-finder"
            onClick={() => setPlansTab("finder")}
            className={`btn-3d-chip px-3.5 py-1.5 text-xs font-semibold sm:text-sm cursor-pointer ${
              plansTab === "finder"
                ? "border-[var(--accent)] bg-[var(--accent)] text-[var(--accent-fg)]"
                : "border-transparent bg-transparent text-[var(--text)] shadow-none hover:border-[var(--accent)]"
            }`}
          >
            {isHi ? hi.planner.title : "Which plan do you need?"}
          </button>
        </div>

        {/* Tab 1: 3-column Website Tiers */}
        <div
          id="panel-website-plans"
          role="tabpanel"
          aria-labelledby="tab-website-plans"
          aria-hidden={plansTab !== "plans"}
          className={
            plansTab === "plans"
              ? "panel-swap mt-5 grid gap-4 md:grid-cols-2 lg:grid-cols-3"
              : "hidden"
          }
        >
          {websiteTiers.map((tier) => (
            <PricingCard key={tier.id} tier={tier} compact />
          ))}
        </div>

        {/* Tab 2: Quick Plan Finder (stays mounted in DOM) */}
        <div
          id="panel-plan-finder"
          role="tabpanel"
          aria-labelledby="tab-plan-finder"
          aria-hidden={plansTab !== "finder"}
          className={plansTab === "finder" ? "panel-swap mt-5" : "hidden"}
        >
          <PlanSelector />
        </div>
      </section>

      {/* 5. Unified Studio Tabs: How I Work · Simple Tech Glossary · Proof */}
      <section
        id="process"
        className="scroll-mt-28 border-y border-[var(--line)] bg-[var(--surface-tint)]/75"
      >
        <div className="mx-auto max-w-[1180px] 2xl:max-w-[1260px] px-4 py-5 sm:px-6 sm:py-7 md:py-8">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div className="max-w-2xl">
              <span className="inline-block rounded-md bg-[var(--secondary-soft)] px-2.5 py-0.5 font-mono text-xs font-semibold uppercase tracking-wider text-[var(--secondary-text)]">
                {isHi ? hi.processSection.eyebrow : "Process · Glossary · Proof"}
              </span>
              <h2 className="mt-2 text-2xl font-bold tracking-tight text-[var(--text)] sm:text-3xl">
                {isHi
                  ? hi.processSection.title
                  : "How I work, tech in simple words & verification"}
              </h2>
              <p className="mt-1 text-sm leading-relaxed text-[var(--muted)]">
                {isHi
                  ? hi.processSection.subtitle
                  : "Switch tabs below to see our 5-step process, plain-English tech terms, or how to verify quality."}
              </p>
            </div>
            <Link
              href="/about"
              className="btn-secondary h-9 shrink-0 self-start whitespace-nowrap px-3.5 text-xs sm:self-auto"
            >
              <span>{isHi ? "हमारे बारे में पढ़ें" : "Learn more about Prateek"}</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>

          {/* 3 Interactive Studio Tabs */}
          <div
            role="tablist"
            aria-label="Process, glossary and verification tabs"
            className="no-scrollbar mt-4 flex items-center gap-2 overflow-x-auto pb-1"
          >
            <button
              type="button"
              role="tab"
              id="tab-studio-process"
              aria-selected={studioTab === "process"}
              aria-controls="panel-studio-process"
              onClick={() => setStudioTab("process")}
              className={`btn-3d-chip shrink-0 px-3.5 py-1.5 text-xs font-semibold sm:text-sm cursor-pointer ${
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
              id="tab-studio-glossary"
              aria-selected={studioTab === "glossary"}
              aria-controls="panel-studio-glossary"
              onClick={() => setStudioTab("glossary")}
              className={`btn-3d-chip shrink-0 px-3.5 py-1.5 text-xs font-semibold sm:text-sm cursor-pointer ${
                studioTab === "glossary"
                  ? "border-[var(--accent)] bg-[var(--accent)] text-[var(--accent-fg)]"
                  : "bg-[var(--surface)] text-[var(--text)] hover:border-[var(--accent)]"
              }`}
            >
              {isHi ? hi.glossarySection.title : "Simple Tech Glossary (8)"}
            </button>
            <button
              type="button"
              role="tab"
              id="tab-studio-verify"
              aria-selected={studioTab === "verify"}
              aria-controls="panel-studio-verify"
              onClick={() => setStudioTab("verify")}
              className={`btn-3d-chip shrink-0 px-3.5 py-1.5 text-xs font-semibold sm:text-sm cursor-pointer ${
                studioTab === "verify"
                  ? "border-[var(--accent)] bg-[var(--accent)] text-[var(--accent-fg)]"
                  : "bg-[var(--surface)] text-[var(--text)] hover:border-[var(--accent)]"
              }`}
            >
              {isHi ? hi.verifySection.title : "What You Verify (4)"}
            </button>
          </div>

          {/* Panel 1: 5-step process in 3-col desktop / 2-col tablet grid */}
          <div
            id="panel-studio-process"
            role="tabpanel"
            aria-labelledby="tab-studio-process"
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
                    {isHi ? "डायरेक्ट इंजीनियरिंग" : "Direct Workflow"}
                  </span>
                  <h3 className="mt-1 text-base font-bold text-[var(--text)]">
                    {isHi
                      ? "सीधे डेवलपर से बात, पूरा कंट्रोल"
                      : "Direct engineering without agency layers"}
                  </h3>
                </div>
                <Link
                  href="/about"
                  className="mt-3 inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-[var(--accent)] hover:underline"
                >
                  <span>
                    {isHi ? "प्रिंसिपल्स और वर्कफ़्लो देखें" : "See how I handle every project"}
                  </span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </li>
            </ol>
          </div>

          {/* Panel 2: Glossary (Show first 6 + View All 8 toggle in DOM) */}
          <div
            id="panel-studio-glossary"
            role="tabpanel"
            aria-labelledby="tab-studio-glossary"
            aria-hidden={studioTab !== "glossary"}
            className={studioTab === "glossary" ? "panel-swap mt-4" : "hidden"}
          >
            <div className="grid gap-3.5 md:grid-cols-2 lg:grid-cols-3">
              {glossaryItems.map((entry, idx) => {
                const gHi = hiContent.glossary[idx];
                const isExtra = idx >= 6 && !glossaryExpanded;
                return (
                  <article
                    key={entry.term}
                    className={
                      isExtra
                        ? "hidden"
                        : "flex flex-col justify-between rounded-xl border border-[var(--line)] bg-[var(--surface)] p-4 shadow-[var(--shadow-sm)]"
                    }
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <h3 className="text-sm font-bold text-[var(--text)] sm:text-base">
                          {isHi && gHi ? gHi.term : entry.term}
                        </h3>
                        <span
                          className={`shrink-0 rounded px-2 py-0.5 font-mono text-[10px] font-semibold ${
                            glossaryTagStyles[idx % glossaryTagStyles.length]
                          }`}
                        >
                          {entry.tag}
                        </span>
                      </div>
                      <p className="mt-1.5 text-xs leading-relaxed text-[var(--text)] sm:text-sm">
                        {isHi && gHi ? gHi.plainMeaning : entry.plainMeaning}
                      </p>
                    </div>
                    <div className="mt-2.5 border-t border-[var(--line)] pt-2">
                      <ReadMoreText
                        text={`${isHi ? hi.glossarySection.whyLabel : "Why it matters: "}${
                          isHi && gHi ? gHi.whyItMatters : entry.whyItMatters
                        }`}
                        lines={2}
                        minChars={80}
                        className="text-xs leading-relaxed text-[var(--muted)]"
                      />
                    </div>
                  </article>
                );
              })}
            </div>
            {glossaryItems.length > 6 && (
              <div className="mt-4 flex justify-center">
                <button
                  type="button"
                  onClick={() => setGlossaryExpanded((prev) => !prev)}
                  aria-expanded={glossaryExpanded}
                  className="btn-secondary h-9 px-4 text-xs"
                >
                  <span>
                    {glossaryExpanded
                      ? isHi
                        ? "कम दिखाएं"
                        : "Show fewer terms"
                      : isHi
                        ? `सभी ${glossaryItems.length} टर्म्स देखें`
                        : `View All ${glossaryItems.length} Terms`}
                  </span>
                  <ChevronDown
                    className={`h-3.5 w-3.5 transition-transform duration-150 ${
                      glossaryExpanded ? "rotate-180" : ""
                    }`}
                    aria-hidden="true"
                  />
                </button>
              </div>
            )}
          </div>

          {/* Panel 3: Proof / What You Can Verify */}
          <div
            id="panel-studio-verify"
            role="tabpanel"
            aria-labelledby="tab-studio-verify"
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
                            ? hi.verifySection.howToCheckLabel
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

      {/* 6. Selected work (show first 6 / View All + 3-col grid when populated) */}
      {projects.length > 0 && (
        <section className="mx-auto max-w-[1180px] 2xl:max-w-[1260px] px-4 py-5 sm:px-6 sm:py-7 md:py-8">
          <div className="max-w-2xl">
            <span className="font-mono text-xs font-semibold uppercase tracking-wider text-[var(--accent)]">
              Selected Work
            </span>
            <h2 className="mt-1.5 text-2xl font-bold tracking-tight text-[var(--text)] sm:text-3xl">
              Recent projects
            </h2>
          </div>
          <div className="mt-4 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {projects.map((project, idx) => (
              <article
                key={project.id}
                className={
                  idx >= 6 && !projectsExpanded
                    ? "hidden"
                    : "rounded-xl border border-[var(--line)] bg-[var(--surface)] p-4 sm:p-5"
                }
              >
                <p className="font-mono text-xs text-[var(--accent)]">
                  {project.category}
                </p>
                <h3 className="mt-1.5 text-lg font-bold text-[var(--text)]">
                  {project.title}
                </h3>
                <div className="mt-1.5">
                  <ReadMoreText text={project.summary} lines={2} />
                </div>
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {project.deliverables.map((item) => (
                    <span
                      key={item}
                      className="rounded border border-[var(--line)] bg-[var(--bg)] px-2 py-0.5 font-mono text-[11px] text-[var(--muted)]"
                    >
                      {item}
                    </span>
                  ))}
                </div>
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-3 inline-flex items-center gap-1 text-sm font-semibold text-[var(--accent)] hover:underline"
                  >
                    <span>Visit website</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                )}
              </article>
            ))}
          </div>
          {projects.length > 6 && (
            <div className="mt-4 flex justify-center">
              <button
                type="button"
                onClick={() => setProjectsExpanded((prev) => !prev)}
                className="btn-secondary h-9 px-4 text-xs"
              >
                {projectsExpanded
                  ? "Show fewer"
                  : `View All ${projects.length} Projects`}
              </button>
            </div>
          )}
        </section>
      )}

      {/* 7. Testimonials (horizontal strip + View All when populated) */}
      {testimonials.length > 0 && (
        <section className="border-t border-[var(--line)] bg-[var(--surface-tint)]">
          <div className="mx-auto max-w-[1180px] 2xl:max-w-[1260px] px-4 py-5 sm:px-6 sm:py-7 md:py-8">
            <div className="max-w-2xl">
              <span className="font-mono text-xs font-semibold uppercase tracking-wider text-[var(--accent)]">
                Client Feedback
              </span>
              <h2 className="mt-1.5 text-2xl font-bold tracking-tight text-[var(--text)] sm:text-3xl">
                What clients say
              </h2>
            </div>
            <div className="mt-4 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {testimonials.map((t, idx) => (
                <blockquote
                  key={t.id}
                  className={
                    idx >= 6 && !testimonialsExpanded
                      ? "hidden"
                      : "flex flex-col justify-between rounded-xl border border-[var(--line)] bg-[var(--surface)] p-4 sm:p-5"
                  }
                >
                  <p className="text-sm leading-relaxed text-[var(--text)]">
                    “{t.quote}”
                  </p>
                  <footer className="mt-3 border-t border-[var(--line)] pt-2.5 text-xs text-[var(--muted)]">
                    <span className="font-semibold text-[var(--text)]">
                      {t.name}
                    </span>
                    <span> — {t.business}</span>
                  </footer>
                </blockquote>
              ))}
            </div>
            {testimonials.length > 6 && (
              <div className="mt-4 flex justify-center">
                <button
                  type="button"
                  onClick={() => setTestimonialsExpanded((prev) => !prev)}
                  className="btn-secondary h-9 px-4 text-xs"
                >
                  {testimonialsExpanded
                    ? "Show fewer"
                    : `View All ${testimonials.length} Reviews`}
                </button>
              </div>
            )}
          </div>
        </section>
      )}

      {/* 8. Compact Top 6 FAQs */}
      <section
        id="faq"
        className="scroll-mt-28 mx-auto w-full max-w-[1180px] 2xl:max-w-[1260px] px-4 py-5 sm:px-6 sm:py-7 md:py-8"
      >
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-2xl">
            <span className="inline-block rounded-md bg-[var(--secondary-soft)] px-2.5 py-0.5 font-mono text-xs font-semibold uppercase tracking-wider text-[var(--secondary-text)]">
              {isHi ? hi.faqSection.eyebrow : "Common Questions"}
            </span>
            <h2 className="mt-2 text-2xl font-bold tracking-tight text-[var(--text)] sm:text-3xl">
              {isHi ? hi.faqSection.title : "Answers before you reach out"}
            </h2>
            <p className="mt-1 text-sm leading-relaxed text-[var(--muted)]">
              {isHi
                ? hi.faqSection.subtitle
                : "Tap any question below to expand the full answer."}
            </p>
          </div>
          <Link
            href="/faq"
            className="btn-secondary h-9 shrink-0 self-start whitespace-nowrap px-3.5 text-xs sm:self-auto"
          >
            <span>{isHi ? hi.faqSection.ctaAll : "Browse All FAQs"}</span>
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </div>

        <div className="mt-4">
          <FaqAccordion items={topFaqs} defaultOpenFirst={false} />
        </div>
      </section>

      {/* 9. Compact Contact Strip + Expandable Inline Form */}
      <section
        id="contact"
        className="scroll-mt-28 border-t border-[var(--line)] bg-[var(--surface-tint)]/75"
      >
        <div className="mx-auto max-w-[1180px] 2xl:max-w-[1260px] px-4 py-5 sm:px-6 sm:py-7 md:py-8">
          <ContactSection headingLevel="h2" collapsibleForm />
        </div>
      </section>
    </>
  );
}
