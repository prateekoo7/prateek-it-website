"use client";

import Link from "next/link";
import {
  ArrowRight,
  Check,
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
import { Reveal } from "@/components/Reveal";
import { ShowcaseSection } from "@/components/ShowcaseSection";
import { PlanSelector } from "@/components/PlanSelector";
import { ServiceVisual } from "@/components/ServiceVisual";
import { PricingCard } from "@/components/PricingCard";
import { FaqAccordion } from "@/components/FaqAccordion";
import { ContactSection } from "@/components/ContactSection";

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
      {/* 1. Hero */}
      <section className="relative overflow-hidden border-b border-[var(--line)]">
        <TechBackdrop />
        <div className="relative z-10 mx-auto max-w-[1180px] 2xl:max-w-[1260px] px-4 py-10 sm:px-6 sm:py-12 md:py-14">
          <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-10">
            <div className="lg:col-span-7">
              <p className="hero-stagger-1 inline-flex items-center gap-2 rounded-full border border-[var(--line)] bg-[var(--surface)] px-3.5 py-1 font-mono text-xs font-semibold text-[var(--secondary-text)] shadow-[var(--shadow-sm)]">
                <span
                  className="h-2 w-2 rounded-full bg-[var(--accent)]"
                  aria-hidden="true"
                />
                <span>{isHi ? hi.hero.eyebrow : homeContent.hero.eyebrow}</span>
              </p>

              <h1 className="hero-stagger-2 mt-5 text-[clamp(1.85rem,3.6vw,2.75rem)] font-extrabold leading-[1.14] tracking-tight text-[var(--text)]">
                {isHi ? hi.hero.h1 : homeContent.hero.h1}
              </h1>

              <p className="hero-stagger-3 mt-5 max-w-xl text-base leading-relaxed text-[var(--muted)] sm:text-lg">
                {isHi ? hi.hero.supporting : homeContent.hero.supporting}
              </p>

              <div className="hero-stagger-4 mt-7 flex flex-wrap items-center gap-3.5">
                <a
                  href={buildWhatsAppUrl(siteConfig.whatsappMessages.general)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary h-11 px-5 text-sm"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  <span>
                    {isHi ? hi.hero.ctaWhatsapp : "Chat on WhatsApp"}
                  </span>
                </a>
                <a
                  href={siteConfig.phoneHref}
                  className="btn-secondary h-11 px-4 text-sm"
                >
                  <Phone
                    className="h-4 w-4 text-[var(--accent)]"
                    aria-hidden="true"
                  />
                  <span>{isHi ? hi.hero.ctaCall : "Call Now"}</span>
                </a>
                <a
                  href={siteConfig.emailHref}
                  className="btn-ghost h-11 px-4 text-sm"
                >
                  <Mail
                    className="h-4 w-4 text-[var(--secondary)]"
                    aria-hidden="true"
                  />
                  <span>{isHi ? hi.hero.ctaEmail : "Send an Email"}</span>
                </a>
              </div>

              <ul className="hero-stagger-4 mt-8 flex flex-col gap-2.5 border-t border-[var(--line)] pt-6 text-sm font-medium text-[var(--text)] sm:flex-row sm:flex-wrap sm:gap-x-6 sm:gap-y-2">
                {heroFacts.map((fact, idx) => {
                  const iconColor =
                    idx === 0
                      ? "text-[var(--accent)]"
                      : idx === 1
                        ? "text-[var(--secondary)]"
                        : "text-[var(--warm)]";
                  return (
                    <li key={fact} className="flex items-center gap-2">
                      <Check
                        className={`h-4 w-4 shrink-0 ${iconColor}`}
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

      {/* 2. High-Contrast Design & Build Visual Showcase */}
      <section
        id="showcase"
        className="border-b border-[var(--spotlight-border)] bg-[var(--spotlight-bg)]"
      >
        <div className="mx-auto max-w-[1180px] 2xl:max-w-[1260px] px-4 py-10 sm:px-6 sm:py-12">
          <div className="mb-7 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div className="max-w-2xl">
              <span className="inline-block rounded-md border border-[var(--spotlight-border)] bg-[var(--spotlight-surface)] px-2.5 py-1 font-mono text-xs font-semibold uppercase tracking-wider text-[#5DCAA5]">
                {isHi ? hi.showcase.eyebrow : "Design & UI Showcase"}
              </span>
              <h2 className="mt-3 text-2xl font-bold tracking-tight text-[var(--spotlight-text)] sm:text-3xl">
                {isHi
                  ? hi.showcase.title
                  : "Websites and apps built to look trustworthy and convert"}
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-[var(--spotlight-muted)] sm:text-base">
                {isHi
                  ? hi.showcase.subtitle
                  : "Switch between industries below to inspect the layout polish, booking flows, checkout experience and mobile screens."}
              </p>
            </div>
            <Link
              href="/contact"
              className="btn-secondary h-10 shrink-0 self-start whitespace-nowrap px-4 text-sm sm:self-auto"
            >
              <span>
                {isHi ? hi.showcase.cta : "Request Custom Layout"}
              </span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
          <ShowcaseSection />
        </div>
      </section>

      {/* 3. Which plan do you need? */}
      <section className="mx-auto max-w-[1180px] 2xl:max-w-[1260px] px-4 py-10 sm:px-6 sm:py-12">
        <Reveal>
          <div className="mb-7 max-w-2xl">
            <span className="inline-block rounded-md bg-[var(--warm-soft)] px-2.5 py-1 font-mono text-xs font-semibold uppercase tracking-wider text-[var(--warm-text)]">
              {isHi ? hi.planner.eyebrow : "Quick Planner"}
            </span>
            <h2 className="mt-3 text-2xl font-bold tracking-tight text-[var(--text)] sm:text-3xl">
              {isHi ? hi.planner.title : "Which plan do you need"}
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[var(--muted)] sm:text-base">
              {isHi
                ? hi.planner.subtitle
                : "Answer three quick questions to see which service and features fit your business best."}
            </p>
          </div>
          <PlanSelector />
        </Reveal>
      </section>

      {/* 4. Services overview */}
      <section className="border-y border-[var(--line)] bg-[var(--surface-tint)]/75">
        <div className="mx-auto max-w-[1180px] 2xl:max-w-[1260px] px-4 py-10 sm:px-6 sm:py-12">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div className="max-w-2xl">
              <span className="inline-block rounded-md bg-[var(--secondary-soft)] px-2.5 py-1 font-mono text-xs font-semibold uppercase tracking-wider text-[var(--secondary-text)]">
                {isHi ? hi.servicesSection.eyebrow : "Services"}
              </span>
              <h2 className="mt-3 text-2xl font-bold tracking-tight text-[var(--text)] sm:text-3xl">
                {isHi
                  ? hi.servicesSection.title
                  : "Four focused ways I help businesses grow online"}
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-[var(--muted)] sm:text-base">
                {isHi
                  ? hi.servicesSection.subtitle
                  : "Every service comes with written scope, direct communication and clear deliverables."}
              </p>
            </div>
            <Link
              href="/services"
              className="btn-secondary h-10 shrink-0 self-start whitespace-nowrap px-4 text-sm sm:self-auto"
            >
              <span>
                {isHi ? hi.servicesSection.ctaAll : "All services"}
              </span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-7 grid gap-5 sm:grid-cols-2 lg:gap-6">
            {services.map((service, idx) => {
              const sHi = hiContent.services.items[service.slug];
              return (
                <Reveal key={service.slug} delayMs={idx * 70}>
                  <article className="card-interactive flex h-full flex-col justify-between overflow-hidden p-5 sm:p-6">
                    <div>
                      <ServiceVisual id={service.id} />
                      <div className="mt-4 flex flex-wrap items-center justify-between gap-2">
                        <h3 className="text-xl font-bold tracking-tight text-[var(--text)]">
                          {isHi && sHi ? sHi.title : service.title}
                        </h3>
                        <span className="rounded-md bg-[var(--secondary-soft)] px-2.5 py-1 font-mono text-xs font-semibold text-[var(--secondary-text)]">
                          {isHi && sHi ? sHi.scopeBadge : service.scopeBadge}
                        </span>
                      </div>
                      <p className="mt-2 text-sm leading-relaxed text-[var(--muted)]">
                        {isHi && sHi ? sHi.tagline : service.tagline}
                      </p>
                      <div className="mt-4 flex flex-wrap gap-1.5">
                        {service.technologies.slice(0, 4).map((tech) => (
                          <span
                            key={tech}
                            className="rounded border border-[var(--line)] bg-[var(--bg)] px-2 py-0.5 font-mono text-[11px] text-[var(--muted)]"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="mt-6 border-t border-[var(--line)] pt-4">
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
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* 5. Plans & Features preview (3 website tiers) */}
      <section className="mx-auto max-w-[1180px] 2xl:max-w-[1260px] px-4 py-10 sm:px-6 sm:py-12">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-2xl">
            <span className="inline-block rounded-md bg-[var(--accent-soft)] px-2.5 py-1 font-mono text-xs font-semibold uppercase tracking-wider text-[var(--accent-soft-text)]">
              {isHi ? hi.plansSection.eyebrow : "Packages & Features"}
            </span>
            <h2 className="mt-3 text-2xl font-bold tracking-tight text-[var(--text)] sm:text-3xl">
              {isHi
                ? hi.plansSection.title
                : "Website plans and what is included"}
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[var(--muted)] sm:text-base">
              {isHi
                ? hi.plansSection.subtitle
                : "Pick the feature set that fits your business today—from a basic static profile to a full online store."}
            </p>
          </div>
          <Link
            href="/pricing"
            className="btn-secondary h-10 shrink-0 self-start whitespace-nowrap px-4 text-sm sm:self-auto"
          >
            <span>
              {isHi ? hi.plansSection.ctaAll : "Compare All Plans & Features"}
            </span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="mt-7 grid gap-5 md:grid-cols-2 lg:grid-cols-3 lg:gap-6">
          {websiteTiers.map((tier, idx) => (
            <Reveal key={tier.id} delayMs={idx * 75} className="h-full">
              <PricingCard tier={tier} compact />
            </Reveal>
          ))}
        </div>
      </section>

      {/* 6. How I work (5-step connected timeline) */}
      <section className="border-y border-[var(--line)] bg-[var(--surface-tint)]/75">
        <div className="mx-auto max-w-[1180px] 2xl:max-w-[1260px] px-4 py-10 sm:px-6 sm:py-12">
          <div className="max-w-2xl">
            <span className="inline-block rounded-md bg-[var(--secondary-soft)] px-2.5 py-1 font-mono text-xs font-semibold uppercase tracking-wider text-[var(--secondary-text)]">
              {isHi ? hi.processSection.eyebrow : "Process"}
            </span>
            <h2 className="mt-3 text-2xl font-bold tracking-tight text-[var(--text)] sm:text-3xl">
              {isHi ? hi.processSection.title : "How I work, step by step"}
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[var(--muted)] sm:text-base">
              {isHi
                ? hi.processSection.subtitle
                : "A predictable five-step workflow so you always know what happens next."}
            </p>
          </div>

          <ol className="relative mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-5 lg:gap-5">
            <div
              className="pointer-events-none absolute left-6 right-6 top-6 hidden h-px bg-[var(--line)] lg:block"
              aria-hidden="true"
            />
            {processSteps.map((item, idx) => (
              <li
                key={item.step}
                className="relative flex gap-4 rounded-xl border border-[var(--line)] bg-[var(--surface)] p-5 shadow-[var(--shadow-sm)] lg:flex-col lg:gap-3"
              >
                <span
                  className={`relative z-10 flex h-10 w-10 shrink-0 items-center justify-center rounded-full border font-mono text-xs font-bold shadow-[var(--shadow-sm)] ${
                    stepBadgeStyles[idx % stepBadgeStyles.length]
                  }`}
                >
                  {item.step}
                </span>
                <div>
                  <h3 className="text-base font-bold text-[var(--text)]">
                    {item.title}
                  </h3>
                  <p className="mt-1 text-xs font-semibold text-[var(--text)]/90">
                    {item.summary}
                  </p>
                  <p className="mt-2 text-xs leading-relaxed text-[var(--muted)]">
                    {item.detail}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* 7. Technology in simple words */}
      <section className="mx-auto max-w-[1180px] 2xl:max-w-[1260px] px-4 py-10 sm:px-6 sm:py-12">
        <div className="max-w-2xl">
          <span className="inline-block rounded-md bg-[var(--warm-soft)] px-2.5 py-1 font-mono text-xs font-semibold uppercase tracking-wider text-[var(--warm-text)]">
            {isHi ? hi.glossarySection.eyebrow : "Plain-English Glossary"}
          </span>
          <h2 className="mt-3 text-2xl font-bold tracking-tight text-[var(--text)] sm:text-3xl">
            {isHi ? hi.glossarySection.title : "Technology in simple words"}
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-[var(--muted)] sm:text-base">
            {isHi
              ? hi.glossarySection.subtitle
              : "No technical jargon. Here is what common website terms actually mean for your business."}
          </p>
        </div>

        <div className="mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {glossaryItems.map((entry, idx) => {
            const gHi = hiContent.glossary[idx];
            return (
              <article
                key={entry.term}
                className="flex flex-col justify-between rounded-xl border border-[var(--line)] bg-[var(--surface)] p-5 shadow-[var(--shadow-sm)]"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="text-base font-bold text-[var(--text)]">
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
                  <p className="mt-2.5 text-sm leading-relaxed text-[var(--text)]">
                    {isHi && gHi ? gHi.plainMeaning : entry.plainMeaning}
                  </p>
                </div>
                <p className="mt-3 border-t border-[var(--line)] pt-3 text-xs leading-relaxed text-[var(--muted)]">
                  <span className="font-semibold text-[var(--text)]">
                    {isHi ? hi.glossarySection.whyLabel : "Why it matters: "}
                  </span>
                  {isHi && gHi ? gHi.whyItMatters : entry.whyItMatters}
                </p>
              </article>
            );
          })}
        </div>
      </section>

      {/* 8. What you can verify */}
      <section className="border-y border-[var(--line)] bg-[var(--surface-tint)]/75">
        <div className="mx-auto max-w-[1180px] 2xl:max-w-[1260px] px-4 py-10 sm:px-6 sm:py-12">
          <div className="max-w-2xl">
            <span className="inline-block rounded-md bg-[var(--accent-soft)] px-2.5 py-1 font-mono text-xs font-semibold uppercase tracking-wider text-[var(--accent-soft-text)]">
              {isHi ? hi.verifySection.eyebrow : "Proof Over Promises"}
            </span>
            <h2 className="mt-3 text-2xl font-bold tracking-tight text-[var(--text)] sm:text-3xl">
              {isHi
                ? hi.verifySection.title
                : "What you can verify yourself"}
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[var(--muted)] sm:text-base">
              {isHi
                ? hi.verifySection.subtitle
                : "Instead of fake review scores or made-up claims, here are things you can check directly before and after working together."}
            </p>
          </div>

          <div className="mt-7 grid gap-5 sm:grid-cols-2">
            {verifyItems.map((item, idx) => (
              <article
                key={item.title}
                className={`rounded-xl border border-[var(--line)] bg-[var(--surface)] p-6 shadow-[var(--shadow-sm)] ${
                  verifyAccentStyles[idx % verifyAccentStyles.length]
                }`}
              >
                <div className="flex items-start gap-3">
                  <ShieldCheck
                    className="mt-0.5 h-5 w-5 shrink-0 text-[var(--accent)]"
                    aria-hidden="true"
                  />
                  <div>
                    <h3 className="text-base font-bold text-[var(--text)]">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[var(--muted)]">
                      {item.description}
                    </p>
                    <p className="mt-3 rounded-lg border border-[var(--line)] bg-[var(--bg)] px-3 py-2 text-xs text-[var(--text)]">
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
      </section>

      {/* 9. Selected work (render only if projects.ts has entries) */}
      {projects.length > 0 && (
        <section className="mx-auto max-w-[1180px] 2xl:max-w-[1260px] px-4 py-10 sm:px-6 sm:py-12">
          <div className="max-w-2xl">
            <span className="font-mono text-xs font-semibold uppercase tracking-wider text-[var(--accent)]">
              Selected Work
            </span>
            <h2 className="mt-2 text-2xl font-bold tracking-tight text-[var(--text)] sm:text-3xl">
              Recent projects
            </h2>
          </div>
          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {projects.map((project) => (
              <article
                key={project.id}
                className="rounded-xl border border-[var(--line)] bg-[var(--surface)] p-6"
              >
                <p className="font-mono text-xs text-[var(--accent)]">
                  {project.category}
                </p>
                <h3 className="mt-2 text-lg font-bold text-[var(--text)]">
                  {project.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[var(--muted)]">
                  {project.summary}
                </p>
                <div className="mt-4 flex flex-wrap gap-1.5">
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
                    className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-[var(--accent)] hover:underline"
                  >
                    <span>Visit website</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                )}
              </article>
            ))}
          </div>
        </section>
      )}

      {/* 10. Testimonials (render only if testimonials.ts has entries) */}
      {testimonials.length > 0 && (
        <section className="border-t border-[var(--line)] bg-[var(--surface-tint)]">
          <div className="mx-auto max-w-[1180px] 2xl:max-w-[1260px] px-4 py-10 sm:px-6 sm:py-12">
            <div className="max-w-2xl">
              <span className="font-mono text-xs font-semibold uppercase tracking-wider text-[var(--accent)]">
                Client Feedback
              </span>
              <h2 className="mt-2 text-2xl font-bold tracking-tight text-[var(--text)] sm:text-3xl">
                What clients say
              </h2>
            </div>
            <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {testimonials.map((t) => (
                <blockquote
                  key={t.id}
                  className="flex flex-col justify-between rounded-xl border border-[var(--line)] bg-[var(--surface)] p-6"
                >
                  <p className="text-sm leading-relaxed text-[var(--text)]">
                    “{t.quote}”
                  </p>
                  <footer className="mt-4 border-t border-[var(--line)] pt-3 text-xs text-[var(--muted)]">
                    <span className="font-semibold text-[var(--text)]">
                      {t.name}
                    </span>
                    <span> — {t.business}</span>
                  </footer>
                </blockquote>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 11. Top 6 FAQs */}
      <section className="mx-auto max-w-[1180px] 2xl:max-w-[1260px] px-4 py-10 sm:px-6 sm:py-12">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-2xl">
            <span className="inline-block rounded-md bg-[var(--secondary-soft)] px-2.5 py-1 font-mono text-xs font-semibold uppercase tracking-wider text-[var(--secondary-text)]">
              {isHi ? hi.faqSection.eyebrow : "Common Questions"}
            </span>
            <h2 className="mt-3 text-2xl font-bold tracking-tight text-[var(--text)] sm:text-3xl">
              {isHi
                ? hi.faqSection.title
                : "Answers before you reach out"}
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[var(--muted)] sm:text-base">
              {isHi
                ? hi.faqSection.subtitle
                : "Short, practical answers on features, timelines, ownership and ongoing support."}
            </p>
          </div>
          <Link
            href="/faq"
            className="btn-secondary h-10 shrink-0 self-start whitespace-nowrap px-4 text-sm sm:self-auto"
          >
            <span>{isHi ? hi.faqSection.ctaAll : "Browse All FAQs"}</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="mt-7">
          <FaqAccordion items={topFaqs} />
        </div>
      </section>

      {/* 12. Contact section */}
      <section
        id="contact"
        className="border-t border-[var(--line)] bg-[var(--surface-tint)]/75"
      >
        <div className="mx-auto max-w-[1180px] 2xl:max-w-[1260px] px-4 py-10 sm:px-6 sm:py-12">
          <ContactSection headingLevel="h2" />
        </div>
      </section>
    </>
  );
}
