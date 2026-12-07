"use client";

import Link from "next/link";
import { ArrowLeft, MessageCircle } from "lucide-react";
import { buildWhatsAppUrl, siteConfig } from "@/content/site";
import { planPolicies } from "@/content/pricing";
import { hiContent } from "@/content/hi";
import { useLocale } from "@/lib/i18n";
import { Breadcrumbs } from "@/components/Breadcrumbs";

export function PrivacyPolicyView() {
  const { locale } = useLocale();
  const isHi = locale === "hi";
  const hi = hiContent.legal.privacy;

  return (
    <article className="mx-auto max-w-[800px] px-4 py-12 sm:px-6 md:py-16">
      <Breadcrumbs
        items={[
          { label: "Privacy Policy", labelHi: hiContent.footer.privacy },
        ]}
      />
      <h1 className="text-3xl font-extrabold tracking-tight text-[var(--text)]">
        {isHi ? hi.title : "Privacy Policy"}
      </h1>
      <p className="mt-2 font-mono text-xs text-[var(--muted)]">
        {siteConfig.brandName} ·{" "}
        {isHi ? hiContent.brand.roleTitle : siteConfig.roleTitle}
      </p>

      {isHi ? (
        <div className="mt-8 space-y-6 text-sm leading-relaxed text-[var(--muted)] sm:text-base">
          {hi.sections.slice(0, 3).map((s) => (
            <section key={s.heading}>
              <h2 className="text-lg font-bold text-[var(--text)]">
                {s.heading}
              </h2>
              <p className="mt-2">{s.body}</p>
            </section>
          ))}
          <section>
            <h2 className="text-lg font-bold text-[var(--text)]">
              {hi.sections[3].heading}
            </h2>
            <p className="mt-2">
              {hi.sections[3].body}{" "}
              <a
                href={siteConfig.emailHref}
                className="font-semibold text-[var(--accent)] underline"
              >
                {siteConfig.email}
              </a>
            </p>
          </section>
        </div>
      ) : (
        <div className="mt-8 space-y-6 text-sm leading-relaxed text-[var(--muted)] sm:text-base">
          <section>
            <h2 className="text-lg font-bold text-[var(--text)]">
              1. Information you share
            </h2>
            <p className="mt-2">
              When you submit the contact form, send a WhatsApp message, call or
              email, you provide details such as your name, phone number, email
              address and project description. This information is used solely to
              respond to your enquiry and discuss your project requirements.
            </p>
          </section>
          <section>
            <h2 className="text-lg font-bold text-[var(--text)]">
              2. No selling or third-party sharing
            </h2>
            <p className="mt-2">
              Your contact details are never sold, rented or shared with
              third-party marketing lists. If a third-party form forwarding
              endpoint is configured, form entries are transmitted securely to
              deliver your enquiry to {siteConfig.brandName}.
            </p>
          </section>
          <section>
            <h2 className="text-lg font-bold text-[var(--text)]">
              3. Theme preference and analytics
            </h2>
            <p className="mt-2">
              Your light or dark theme choice and language selection are saved
              locally in your browser using{" "}
              <code className="font-mono text-xs">localStorage</code> so the
              site remembers your preference. If Google Analytics is enabled via{" "}
              <code className="font-mono text-xs">NEXT_PUBLIC_GA_ID</code>,
              aggregate page-view statistics may be collected in accordance with
              Google Analytics policies.
            </p>
          </section>
          <section>
            <h2 className="text-lg font-bold text-[var(--text)]">
              4. Contact for data requests
            </h2>
            <p className="mt-2">
              To request deletion or correction of any enquiry details you have
              shared, email{" "}
              <a
                href={siteConfig.emailHref}
                className="font-semibold text-[var(--accent)] underline"
              >
                {siteConfig.email}
              </a>
              .
            </p>
          </section>
        </div>
      )}
    </article>
  );
}

export function TermsView() {
  const { locale } = useLocale();
  const isHi = locale === "hi";
  const hi = hiContent.legal.terms;

  return (
    <article className="mx-auto max-w-[800px] px-4 py-12 sm:px-6 md:py-16">
      <Breadcrumbs
        items={[
          { label: "Terms of Service", labelHi: hiContent.footer.terms },
        ]}
      />
      <h1 className="text-3xl font-extrabold tracking-tight text-[var(--text)]">
        {isHi ? hi.title : "Terms of Service"}
      </h1>
      <p className="mt-2 font-mono text-xs text-[var(--muted)]">
        {siteConfig.brandName} ·{" "}
        {isHi ? hiContent.brand.roleTitle : siteConfig.roleTitle}
      </p>

      {isHi ? (
        <div className="mt-8 space-y-6 text-sm leading-relaxed text-[var(--muted)] sm:text-base">
          <section>
            <h2 className="text-lg font-bold text-[var(--text)]">
              {hi.sections[0].heading}
            </h2>
            <p className="mt-2">{hi.sections[0].body}</p>
          </section>
          <section>
            <h2 className="text-lg font-bold text-[var(--text)]">
              {hi.sections[1].heading}
            </h2>
            <p className="mt-2">{hi.sections[1].body}</p>
          </section>
          <section>
            <h2 className="text-lg font-bold text-[var(--text)]">
              {hi.sections[2].heading}
            </h2>
            <p className="mt-2">{hiContent.pricing.policies.handoverNote}</p>
          </section>
          <section>
            <h2 className="text-lg font-bold text-[var(--text)]">
              {hi.sections[3].heading}
            </h2>
            <p className="mt-2">{hi.sections[3].body}</p>
          </section>
          <section>
            <h2 className="text-lg font-bold text-[var(--text)]">
              {hi.sections[4].heading}
            </h2>
            <p className="mt-2">
              {hi.sections[4].bodyPrefix}
              <a
                href={siteConfig.emailHref}
                className="font-semibold text-[var(--accent)] underline"
              >
                {siteConfig.email}
              </a>{" "}
              / {siteConfig.phone}
            </p>
          </section>
        </div>
      ) : (
        <div className="mt-8 space-y-6 text-sm leading-relaxed text-[var(--muted)] sm:text-base">
          <section>
            <h2 className="text-lg font-bold text-[var(--text)]">
              1. Scope and written deliverables
            </h2>
            <p className="mt-2">
              Every project is confirmed with a written feature list and
              delivery timeline before development begins. Requests outside the
              agreed scope are reviewed and confirmed separately before extra
              work starts.
            </p>
          </section>
          <section>
            <h2 className="text-lg font-bold text-[var(--text)]">
              2. Ownership and third-party accounts
            </h2>
            <p className="mt-2">
              Upon project completion, you receive full ownership of your custom
              website or application source code and associated accounts.
              Third-party registrations—including domains, hosting accounts,
              Google Play Console, Apple Developer Program, SMS/OTP services and
              ad accounts—are held directly in your own business name.
            </p>
          </section>
          <section>
            <h2 className="text-lg font-bold text-[var(--text)]">
              3. Handover and support
            </h2>
            <p className="mt-2">{planPolicies.handoverNote}</p>
          </section>
          <section>
            <h2 className="text-lg font-bold text-[var(--text)]">
              4. SEO and marketing expectations
            </h2>
            <p className="mt-2">
              Search engine visibility and ad performance depend on competition,
              search engine algorithms and market conditions. We follow
              transparent, compliant practices and never guarantee fixed search
              positions.
            </p>
          </section>
          <section>
            <h2 className="text-lg font-bold text-[var(--text)]">
              5. Questions
            </h2>
            <p className="mt-2">
              For questions about these terms, reach out via{" "}
              <a
                href={siteConfig.emailHref}
                className="font-semibold text-[var(--accent)] underline"
              >
                {siteConfig.email}
              </a>{" "}
              or call {siteConfig.phone}.
            </p>
          </section>
        </div>
      )}
    </article>
  );
}

export function NotFoundView() {
  const { locale } = useLocale();
  const isHi = locale === "hi";
  const hi = hiContent.notFound;

  return (
    <section className="bg-dot-grid mx-auto flex min-h-[65vh] max-w-[1180px] 2xl:max-w-[1260px] flex-col items-start justify-center px-4 py-16 sm:px-6">
      <span className="rounded border border-[var(--line)] bg-[var(--surface)] px-2.5 py-1 font-mono text-xs font-semibold text-[var(--accent)]">
        {isHi ? hi.badge : "404 · Page Not Found"}
      </span>
      <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-[var(--text)] sm:text-4xl">
        {isHi ? hi.title : "This page could not be found"}
      </h1>
      <p className="mt-3 max-w-lg text-base leading-relaxed text-[var(--muted)]">
        {isHi
          ? hi.subtitle
          : "The link may have moved or been typed incorrectly. You can return to the home page, view services and plans, or message on WhatsApp."}
      </p>

      <div className="mt-7 flex flex-wrap gap-3">
        <Link href="/" className="btn-primary h-11 px-5 text-sm">
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>{isHi ? hi.backHome : "Back to Home"}</span>
        </Link>
        <Link href="/pricing" className="btn-secondary h-11 px-4 text-sm">
          <span>{isHi ? hi.viewPlans : "View Plans"}</span>
        </Link>
        <a
          href={buildWhatsAppUrl(siteConfig.whatsappMessages.general)}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-secondary h-11 px-4 text-sm"
        >
          <MessageCircle
            className="h-4 w-4 text-[var(--accent)]"
            aria-hidden="true"
          />
          <span>{isHi ? hi.whatsapp : "WhatsApp"}</span>
        </a>
      </div>
    </section>
  );
}
