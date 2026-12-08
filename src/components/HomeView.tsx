"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Check,
  Compass,
  Layers,
  Mail,
  MessageCircle,
  Phone,
} from "lucide-react";
import { buildWhatsAppUrl, homeContent, siteConfig } from "@/content/site";
import { services } from "@/content/services";
import { projects } from "@/content/projects";
import { testimonials } from "@/content/testimonials";
import { faqs } from "@/content/faq";
import { hiContent } from "@/content/hi";
import { useLocale } from "@/lib/i18n";
import { HeroIllustration } from "@/components/HeroIllustration";
import { TechBackdrop } from "@/components/TechBackdrop";
import { ShowcaseSection } from "@/components/ShowcaseSection";
import { ServiceVisual } from "@/components/ServiceVisual";
import { FaqAccordion } from "@/components/FaqAccordion";
import { ContactSection } from "@/components/ContactSection";
import { ReadMoreText } from "@/components/ReadMoreText";

export function HomeView() {
  const { locale } = useLocale();
  const isHi = locale === "hi";
  const hi = hiContent.home;

  const [projectsExpanded, setProjectsExpanded] = useState(false);
  const [testimonialsExpanded, setTestimonialsExpanded] = useState(false);

  const topFaqs = faqs
    .filter((f) => f.featuredOnHome)
    .slice(0, 3)
    .map((f) => {
      if (!isHi) return f;
      const t = hiContent.faq.items[f.id];
      return t ? { ...f, question: t.question, answer: t.answer } : f;
    });

  const heroFacts = isHi ? hi.hero.facts : homeContent.hero.facts;

  return (
    <>
      {/* 1. Compact Hero */}
      <section
        id="hero"
        className="relative scroll-mt-20 overflow-hidden border-b border-[var(--line)]"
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

              <h1 className="hero-stagger-2 mt-2.5 text-[clamp(1.75rem,3.4vw,2.55rem)] font-extrabold leading-[1.13] tracking-tight text-[var(--text)]">
                {isHi ? hi.hero.h1 : homeContent.hero.h1}
              </h1>

              <div className="hero-stagger-3 mt-2 max-w-xl">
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

              <ul className="hero-stagger-4 mt-4 flex flex-col gap-1.5 border-t border-[var(--line)] pt-3.5 text-xs font-medium text-[var(--text)] sm:flex-row sm:flex-wrap sm:gap-x-5 sm:gap-y-1.5 sm:text-sm">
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

      {/* 2. Interactive Showcase Carousel + Live Mini-Demos */}
      <section
        id="showcase"
        className="scroll-mt-20 border-b border-[var(--spotlight-border)] bg-[var(--spotlight-bg)]"
      >
        <div className="mx-auto max-w-[1180px] 2xl:max-w-[1260px] px-4 py-5 sm:px-6 sm:py-7 md:py-8">
          <div className="mb-4 flex flex-col gap-3 sm:mb-5 sm:flex-row sm:items-end sm:justify-between">
            <div className="max-w-2xl">
              <span className="inline-block rounded-md border border-[var(--spotlight-border)] bg-[var(--spotlight-surface)] px-2.5 py-0.5 font-mono text-xs font-semibold uppercase tracking-wider text-[#5DCAA5]">
                {isHi ? hi.showcase.eyebrow : "Design & Interactive Demo"}
              </span>
              <h2 className="mt-1.5 text-2xl font-bold tracking-tight text-[var(--spotlight-text)] sm:text-3xl">
                {isHi
                  ? hi.showcase.title
                  : "Websites and apps built to look trustworthy and convert"}
              </h2>
              <p className="mt-1 text-sm leading-relaxed text-[var(--spotlight-muted)]">
                {isHi
                  ? hi.showcase.subtitle
                  : "Explore our 4 sample industry systems or click Try Interactive Demo to test real flows."}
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

      {/* 3. Services 3-Col Grid + Dedicated Pages Hub (/pricing & /about) */}
      <section
        id="services"
        className="scroll-mt-20 border-b border-[var(--line)] bg-[var(--surface-tint)]/75"
      >
        <div className="mx-auto max-w-[1180px] 2xl:max-w-[1260px] px-4 py-5 sm:px-6 sm:py-7 md:py-8">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div className="max-w-2xl">
              <span className="inline-block rounded-md bg-[var(--secondary-soft)] px-2.5 py-0.5 font-mono text-xs font-semibold uppercase tracking-wider text-[var(--secondary-text)]">
                {isHi ? hi.servicesSection.eyebrow : "Services"}
              </span>
              <h2 className="mt-1.5 text-2xl font-bold tracking-tight text-[var(--text)] sm:text-3xl">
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

          <div className="mt-4 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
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
                    <div
                      className={isTrailingFull ? "lg:w-[260px] shrink-0" : ""}
                    >
                      <ServiceVisual id={service.id} />
                    </div>
                    <div className={isTrailingFull ? "mt-3 lg:mt-0 lg:flex-1" : ""}>
                      <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2 lg:mt-2.5">
                        <h3 className="text-lg font-bold tracking-tight text-[var(--text)]">
                          {isHi && sHi ? sHi.title : service.title}
                        </h3>
                        <span className="rounded-md bg-[var(--secondary-soft)] px-2 py-0.5 font-mono text-[11px] font-semibold text-[var(--secondary-text)]">
                          {isHi && sHi ? sHi.scopeBadge : service.scopeBadge}
                        </span>
                      </div>
                      <div className="mt-1">
                        <ReadMoreText
                          text={isHi && sHi ? sHi.tagline : service.tagline}
                          lines={2}
                          minChars={85}
                          className="text-xs leading-relaxed text-[var(--muted)] sm:text-sm"
                        />
                      </div>
                      <div className="mt-2 flex flex-wrap gap-1.5">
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
                        : "mt-3.5 border-t border-[var(--line)] pt-3"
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

          {/* Dedicated Exploration Strip: Plans & Finder (/pricing) + Process & Proof (/about) */}
          <div className="mt-5 grid gap-4 md:grid-cols-2">
            <div className="flex flex-col justify-between gap-3 rounded-xl border border-[var(--line)] border-l-4 border-l-[var(--accent)] bg-[var(--surface)] p-4 shadow-[var(--shadow-sm)] sm:flex-row sm:items-center">
              <div className="flex items-start gap-3">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[var(--accent-soft)] text-[var(--accent)]">
                  <Layers className="h-4 w-4" aria-hidden="true" />
                </span>
                <div>
                  <h3 className="text-sm font-bold text-[var(--text)] sm:text-base">
                    {isHi
                      ? "पैकेजेस, तुलना और प्लान फ़ाइंडर"
                      : "Plans, Comparison & Interactive Plan Finder"}
                  </h3>
                  <p className="mt-0.5 text-xs text-[var(--muted)]">
                    {isHi
                      ? "स्टैटिक, बिज़नेस, ई-कॉमर्स प्लान्स, टेक ग्लॉसरी और सही प्लान चुनने का टूल देखें।"
                      : "Explore static, business & e-commerce tiers, simple tech glossary, and the 3-step finder."}
                  </p>
                </div>
              </div>
              <Link
                href="/pricing"
                className="btn-primary h-9 shrink-0 self-start whitespace-nowrap px-3.5 text-xs sm:self-auto"
              >
                <span>{isHi ? "प्लान्स देखें" : "Explore Plans"}</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </div>

            <div className="flex flex-col justify-between gap-3 rounded-xl border border-[var(--line)] border-l-4 border-l-[var(--secondary)] bg-[var(--surface)] p-4 shadow-[var(--shadow-sm)] sm:flex-row sm:items-center">
              <div className="flex items-start gap-3">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[var(--secondary-soft)] text-[var(--secondary)]">
                  <Compass className="h-4 w-4" aria-hidden="true" />
                </span>
                <div>
                  <h3 className="text-sm font-bold text-[var(--text)] sm:text-base">
                    {isHi
                      ? "5-स्टेप वर्कफ़्लो और क्वालिटी वेरिफ़िकेशन"
                      : "5-Step Work Process & What You Can Verify"}
                  </h3>
                  <p className="mt-0.5 text-xs text-[var(--muted)]">
                    {isHi
                      ? "जानें प्रोजेक्ट कैसे चलता है, कोड ओनरशिप कैसे मिलती है और क्वालिटी कैसे जांचें।"
                      : "See how direct engineering works, account handover rules, and verifiable quality checks."}
                  </p>
                </div>
              </div>
              <Link
                href="/about"
                className="btn-secondary h-9 shrink-0 self-start whitespace-nowrap px-3.5 text-xs sm:self-auto"
              >
                <span>{isHi ? "प्रोसेस जानें" : "Learn More"}</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Optional Projects & Testimonials Carousels when real entries exist */}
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

      {/* 4. Top 3 Quick FAQs + Compact Direct Contact Strip */}
      <section
        id="contact"
        className="scroll-mt-20 mx-auto w-full max-w-[1180px] 2xl:max-w-[1260px] px-4 py-5 sm:px-6 sm:py-7 md:py-8"
      >
        <div className="mb-6 rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-4 shadow-[var(--shadow-sm)] sm:p-5">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <span className="inline-block rounded-md bg-[var(--secondary-soft)] px-2 py-0.5 font-mono text-[11px] font-semibold uppercase tracking-wider text-[var(--secondary-text)]">
                {isHi ? hi.faqSection.eyebrow : "Common Questions"}
              </span>
              <h2 className="mt-1 text-lg font-bold tracking-tight text-[var(--text)] sm:text-xl">
                {isHi ? hi.faqSection.title : "Answers before you reach out"}
              </h2>
            </div>
            <Link
              href="/faq"
              className="btn-secondary h-8 shrink-0 self-start whitespace-nowrap px-3 text-xs sm:self-auto"
            >
              <span>{isHi ? hi.faqSection.ctaAll : "Browse All FAQs"}</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>
          <div className="mt-3">
            <FaqAccordion items={topFaqs} defaultOpenFirst={false} />
          </div>
        </div>

        <ContactSection headingLevel="h2" collapsibleForm />
      </section>
    </>
  );
}
