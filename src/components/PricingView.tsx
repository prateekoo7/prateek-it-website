"use client";

import Link from "next/link";
import { Check, MessageCircle } from "lucide-react";
import {
  addons,
  planPolicies,
  pricingTiers,
  websiteAndAppComparison,
} from "@/content/pricing";
import { buildWhatsAppUrl, siteConfig } from "@/content/site";
import { hiContent } from "@/content/hi";
import { useLocale } from "@/lib/i18n";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { PricingCard } from "@/components/PricingCard";
import { TechBackdrop } from "@/components/TechBackdrop";
import { Reveal } from "@/components/Reveal";

export function PricingView() {
  const { locale } = useLocale();
  const isHi = locale === "hi";
  const hi = hiContent.pricing;

  const websiteAndAppTiers = pricingTiers.filter(
    (t) => t.category === "website" || t.category === "app"
  );
  const monthlyTiers = pricingTiers.filter(
    (t) => t.category === "seo" || t.category === "marketing"
  );

  const displayComparisonHeaders = isHi
    ? hi.comparisonHeaders
    : {
        feature: "Feature",
        staticSite: "Basic static",
        businessSite: "Business website",
        ecommerceSite: "E-commerce",
        mobileApp: "Mobile app",
      };

  const displayComparisonRows = isHi
    ? hi.comparisonRows
    : websiteAndAppComparison;

  const displayAddons = isHi ? hi.addons : addons;
  const displayScoping = isHi
    ? hi.policies.howScopingWorks
    : planPolicies.howScopingWorks;
  const displayHandover = isHi
    ? hi.policies.handoverNote
    : planPolicies.handoverNote;
  const displayAccounts = isHi
    ? hi.policies.thirdPartyAccounts
    : planPolicies.thirdPartyAccounts;

  return (
    <>
      <section className="relative overflow-hidden border-b border-[var(--line)]">
        <TechBackdrop />
        <div className="relative z-10 mx-auto max-w-[1180px] 2xl:max-w-[1260px] px-4 py-8 sm:px-6 md:py-11">
          <Breadcrumbs
            items={[
              {
                label: "Plans & Features",
                labelHi: hiContent.footer.plansLink,
              },
            ]}
          />
          <span className="inline-block rounded-md bg-[var(--page-accent-soft)] px-2.5 py-1 font-mono text-xs font-semibold uppercase tracking-wider text-[var(--page-accent-text)]">
            {isHi ? hi.pageEyebrow : "Structured Feature Packages"}
          </span>
          <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-[var(--text)] sm:text-4xl">
            {isHi ? hi.pageTitle : "Plans, features and what is included"}
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-[var(--muted)] sm:text-lg">
            {isHi
              ? hi.pageSubtitle
              : "Every package clearly shows who it is built for, what features are included, what optional additions exist, and what is handled separately."}
          </p>
        </div>
      </section>

      {/* Websites & Mobile App tiers */}
      <section className="mx-auto max-w-[1180px] 2xl:max-w-[1260px] px-4 py-9 sm:px-6 sm:py-11">
        <div className="mb-7">
          <span className="font-mono text-xs font-semibold uppercase tracking-wider text-[var(--accent)]">
            {isHi ? hi.projectsEyebrow : "Project Builds"}
          </span>
          <h2 className="mt-2 text-2xl font-bold tracking-tight text-[var(--text)]">
            {isHi ? hi.projectsTitle : "Websites and mobile apps"}
          </h2>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          {websiteAndAppTiers.map((tier, idx) => (
            <Reveal key={tier.id} delayMs={idx * 60} className="h-full">
              <PricingCard tier={tier} />
            </Reveal>
          ))}
        </div>
      </section>

      {/* SEO & Digital Marketing monthly tiers */}
      <section className="border-y border-[var(--line)] bg-[var(--surface)]/60">
        <div className="mx-auto max-w-[1180px] 2xl:max-w-[1260px] px-4 py-9 sm:px-6 sm:py-11">
          <div className="mb-7 max-w-2xl">
            <span className="font-mono text-xs font-semibold uppercase tracking-wider text-[var(--accent)]">
              {isHi ? hi.monthlyEyebrow : "Ongoing Services"}
            </span>
            <h2 className="mt-2 text-2xl font-bold tracking-tight text-[var(--text)]">
              {isHi ? hi.monthlyTitle : "SEO and digital marketing"}
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[var(--muted)]">
              {isHi
                ? hi.monthlySubtitle
                : "Transparent ongoing growth work where ad accounts and analytics stay directly under your ownership."}
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            {monthlyTiers.map((tier) => (
              <PricingCard key={tier.id} tier={tier} />
            ))}
          </div>
        </div>
      </section>

      {/* Comparison Table */}
      <section className="mx-auto max-w-[1180px] 2xl:max-w-[1260px] px-4 py-9 sm:px-6 sm:py-11">
        <div className="mb-6 max-w-2xl">
          <span className="font-mono text-xs font-semibold uppercase tracking-wider text-[var(--accent)]">
            {isHi ? hi.compareEyebrow : "Side-by-Side"}
          </span>
          <h2 className="mt-2 text-2xl font-bold tracking-tight text-[var(--text)]">
            {isHi ? hi.compareTitle : "Compare website and app packages"}
          </h2>
        </div>

        <div className="overflow-x-auto rounded-xl border border-[var(--line)] bg-[var(--surface)]">
          <table className="w-full min-w-[680px] border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-[var(--line)] bg-[var(--bg)]">
                <th className="px-4 py-3.5 font-mono text-xs font-semibold uppercase tracking-wider text-[var(--muted)]">
                  {displayComparisonHeaders.feature}
                </th>
                <th className="px-4 py-3.5 font-bold text-[var(--text)]">
                  {displayComparisonHeaders.staticSite}
                </th>
                <th className="px-4 py-3.5 font-bold text-[var(--accent)]">
                  {displayComparisonHeaders.businessSite}
                </th>
                <th className="px-4 py-3.5 font-bold text-[var(--text)]">
                  {displayComparisonHeaders.ecommerceSite}
                </th>
                <th className="px-4 py-3.5 font-bold text-[var(--text)]">
                  {displayComparisonHeaders.mobileApp}
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--line)]">
              {displayComparisonRows.map((row) => (
                <tr key={row.feature} className="hover:bg-[var(--bg)]/60">
                  <th
                    scope="row"
                    className="px-4 py-3.5 font-semibold text-[var(--text)]"
                  >
                    {row.feature}
                  </th>
                  <td className="px-4 py-3.5 text-[var(--muted)]">
                    {row.staticSite}
                  </td>
                  <td className="px-4 py-3.5 font-medium text-[var(--text)]">
                    {row.businessSite}
                  </td>
                  <td className="px-4 py-3.5 text-[var(--muted)]">
                    {row.ecommerceSite}
                  </td>
                  <td className="px-4 py-3.5 text-[var(--muted)]">
                    {row.mobileApp}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Add-ons */}
      <section className="border-y border-[var(--line)] bg-[var(--surface)]/60">
        <div className="mx-auto max-w-[1180px] 2xl:max-w-[1260px] px-4 py-9 sm:px-6 sm:py-11">
          <div className="mb-7 max-w-2xl">
            <span className="font-mono text-xs font-semibold uppercase tracking-wider text-[var(--accent)]">
              {isHi ? hi.addonsEyebrow : "Optional Add-ons"}
            </span>
            <h2 className="mt-2 text-2xl font-bold tracking-tight text-[var(--text)]">
              {isHi ? hi.addonsTitle : "Add only what you need"}
            </h2>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {displayAddons.map((addon, idx) => {
              const isTrailingFull =
                displayAddons.length % 3 === 1 &&
                idx === displayAddons.length - 1;
              return (
                <article
                  key={addon.name}
                  className={`rounded-xl border border-[var(--line)] bg-[var(--surface)] p-5 ${
                    isTrailingFull
                      ? "sm:col-span-2 lg:col-span-3 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between"
                      : ""
                  }`}
                >
                  <div className={isTrailingFull ? "sm:max-w-xs shrink-0" : ""}>
                    <h3 className="text-base font-bold text-[var(--text)]">
                      {addon.name}
                    </h3>
                    <p className="mt-1 font-mono text-xs font-semibold text-[var(--accent)]">
                      {addon.scopeNote}
                    </p>
                  </div>
                  <p
                    className={`text-sm leading-relaxed text-[var(--muted)] ${
                      isTrailingFull ? "sm:max-w-2xl" : "mt-2.5"
                    }`}
                  >
                    {addon.notes}
                  </p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* How scoping works & Third-party account ownership */}
      <section className="mx-auto max-w-[1180px] 2xl:max-w-[1260px] px-4 py-9 sm:px-6 sm:py-11">
        <div className="grid gap-8 lg:grid-cols-12">
          <div className="space-y-6 lg:col-span-6">
            <article className="rounded-xl border border-[var(--line)] bg-[var(--surface)] p-6">
              <h2 className="text-xl font-bold text-[var(--text)]">
                {isHi ? hi.scopingTitle : "How project scoping works"}
              </h2>
              <ul className="mt-4 space-y-3 text-sm leading-relaxed text-[var(--muted)]">
                {displayScoping.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <Check
                      className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent)]"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </article>

            <article className="rounded-xl border border-[var(--line)] bg-[var(--surface)] p-6">
              <h2 className="text-xl font-bold text-[var(--text)]">
                {isHi ? hi.handoverTitle : "Handover and documentation"}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[var(--text)]">
                {displayHandover}
              </p>
            </article>
          </div>

          <div className="lg:col-span-6">
            <article className="rounded-xl border border-[var(--line)] bg-[var(--surface)] p-6">
              <h2 className="text-xl font-bold text-[var(--text)]">
                {isHi ? hi.accountsTitle : "Accounts registered in your name"}
              </h2>
              <p className="mt-2 text-sm text-[var(--muted)]">
                {isHi
                  ? hi.accountsSub
                  : "Domain, hosting and app store accounts stay under your own credentials so you always keep full control."}
              </p>

              <div className="mt-5 divide-y divide-[var(--line)]">
                {displayAccounts.map((r) => (
                  <div key={r.item} className="py-3.5 first:pt-0 last:pb-0">
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <h3 className="text-sm font-bold text-[var(--text)]">
                        {r.item}
                      </h3>
                      <span className="font-mono text-xs font-semibold text-[var(--accent)]">
                        {r.ownership}
                      </span>
                    </div>
                    <p className="mt-1 text-xs leading-relaxed text-[var(--muted)]">
                      {r.note}
                    </p>
                  </div>
                ))}
              </div>
            </article>
          </div>
        </div>

        <div className="mt-10 rounded-xl border border-[var(--accent)] bg-[var(--surface)] p-6 sm:flex sm:items-center sm:justify-between sm:p-8">
          <div>
            <h2 className="text-xl font-bold text-[var(--text)]">
              {isHi
                ? hi.bottomTitle
                : "Need help choosing the right features"}
            </h2>
            <p className="mt-1 text-sm text-[var(--muted)]">
              {isHi
                ? hi.bottomSub
                : "Send a short note on WhatsApp or ask a question on the contact page."}
            </p>
          </div>
          <div className="mt-4 flex flex-wrap gap-3 sm:mt-0">
            <a
              href={buildWhatsAppUrl(siteConfig.whatsappMessages.pricing)}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary h-10 px-4 text-sm"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              <span>{isHi ? hi.bottomWhatsapp : "Discuss on WhatsApp"}</span>
            </a>
            <Link href="/contact" className="btn-secondary h-10 px-4 text-sm">
              <span>{isHi ? hi.bottomForm : "Contact form"}</span>
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
