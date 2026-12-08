"use client";

import { useState } from "react";
import Link from "next/link";
import { Check, ChevronDown, MessageCircle } from "lucide-react";
import {
  addons,
  planPolicies,
  pricingTiers,
  websiteAndAppComparison,
} from "@/content/pricing";
import { glossaryItems } from "@/content/glossary";
import { buildWhatsAppUrl, siteConfig } from "@/content/site";
import { hiContent } from "@/content/hi";
import { useLocale } from "@/lib/i18n";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { PricingCard } from "@/components/PricingCard";
import { PlanSelector } from "@/components/PlanSelector";
import { TechBackdrop } from "@/components/TechBackdrop";
import { ReadMoreText } from "@/components/ReadMoreText";

const glossaryTagStyles = [
  "bg-[var(--secondary-soft)] text-[var(--secondary-text)]",
  "bg-[var(--accent-soft)] text-[var(--accent-soft-text)]",
  "bg-[var(--warm-soft)] text-[var(--warm-text)]",
];

export function PricingView() {
  const { locale } = useLocale();
  const isHi = locale === "hi";
  const hi = hiContent.pricing;
  const hiHome = hiContent.home;

  const [packageTab, setPackageTab] = useState<
    "builds" | "growth" | "compare" | "finder" | "glossary"
  >("builds");
  const [addonsExpanded, setAddonsExpanded] = useState(false);
  const [glossaryExpanded, setGlossaryExpanded] = useState(false);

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
        <div className="relative z-10 mx-auto max-w-[1180px] 2xl:max-w-[1260px] px-4 py-5 sm:px-6 sm:py-7 md:py-8">
          <Breadcrumbs
            items={[
              {
                label: "Plans & Features",
                labelHi: hiContent.footer.plansLink,
              },
            ]}
          />
          <span className="inline-block rounded-md bg-[var(--page-accent-soft)] px-2.5 py-0.5 font-mono text-xs font-semibold uppercase tracking-wider text-[var(--page-accent-text)]">
            {isHi ? hi.pageEyebrow : "Structured Feature Packages"}
          </span>
          <h1 className="mt-2 text-2xl font-extrabold tracking-tight text-[var(--text)] sm:text-3xl md:text-4xl">
            {isHi ? hi.pageTitle : "Plans, features and what is included"}
          </h1>
          <div className="mt-2 max-w-2xl">
            <ReadMoreText
              text={
                isHi
                  ? hi.pageSubtitle
                  : "Every package clearly shows who it is built for, what features are included, what optional additions exist, and what is handled separately."
              }
              lines={2}
              minChars={130}
              className="text-sm leading-relaxed text-[var(--muted)] sm:text-base"
            />
          </div>
        </div>
      </section>

      {/* Tabbed Packages, Comparison, Plan Finder & Tech Glossary (all panels preserved in DOM) */}
      <section className="mx-auto max-w-[1180px] 2xl:max-w-[1260px] px-4 py-5 sm:px-6 sm:py-7 md:py-8">
        <div
          role="tablist"
          aria-label="Package categories, comparison, finder and glossary"
          className="no-scrollbar flex items-center gap-2 overflow-x-auto pb-1"
        >
          <button
            type="button"
            role="tab"
            id="tab-pricing-builds"
            aria-selected={packageTab === "builds"}
            aria-controls="panel-pricing-builds"
            onClick={() => setPackageTab("builds")}
            className={`btn-3d-chip shrink-0 px-3.5 py-1.5 text-xs font-semibold sm:text-sm cursor-pointer ${
              packageTab === "builds"
                ? "border-[var(--accent)] bg-[var(--accent)] text-[var(--accent-fg)]"
                : "bg-[var(--surface)] text-[var(--text)] hover:border-[var(--accent)]"
            }`}
          >
            {isHi
              ? `${hi.projectsTitle} (${websiteAndAppTiers.length})`
              : `Websites & Apps (${websiteAndAppTiers.length})`}
          </button>
          <button
            type="button"
            role="tab"
            id="tab-pricing-growth"
            aria-selected={packageTab === "growth"}
            aria-controls="panel-pricing-growth"
            onClick={() => setPackageTab("growth")}
            className={`btn-3d-chip shrink-0 px-3.5 py-1.5 text-xs font-semibold sm:text-sm cursor-pointer ${
              packageTab === "growth"
                ? "border-[var(--accent)] bg-[var(--accent)] text-[var(--accent-fg)]"
                : "bg-[var(--surface)] text-[var(--text)] hover:border-[var(--accent)]"
            }`}
          >
            {isHi
              ? `${hi.monthlyTitle} (${monthlyTiers.length})`
              : `SEO & Marketing (${monthlyTiers.length})`}
          </button>
          <button
            type="button"
            role="tab"
            id="tab-pricing-compare"
            aria-selected={packageTab === "compare"}
            aria-controls="panel-pricing-compare"
            onClick={() => setPackageTab("compare")}
            className={`btn-3d-chip shrink-0 px-3.5 py-1.5 text-xs font-semibold sm:text-sm cursor-pointer ${
              packageTab === "compare"
                ? "border-[var(--accent)] bg-[var(--accent)] text-[var(--accent-fg)]"
                : "bg-[var(--surface)] text-[var(--text)] hover:border-[var(--accent)]"
            }`}
          >
            {isHi ? hi.compareTitle : "Compare Table"}
          </button>
          <button
            type="button"
            role="tab"
            id="tab-pricing-finder"
            aria-selected={packageTab === "finder"}
            aria-controls="panel-pricing-finder"
            onClick={() => setPackageTab("finder")}
            className={`btn-3d-chip shrink-0 px-3.5 py-1.5 text-xs font-semibold sm:text-sm cursor-pointer ${
              packageTab === "finder"
                ? "border-[var(--accent)] bg-[var(--accent)] text-[var(--accent-fg)]"
                : "bg-[var(--surface)] text-[var(--text)] hover:border-[var(--accent)]"
            }`}
          >
            {isHi ? hiHome.planner.title : "Quick Plan Finder"}
          </button>
          <button
            type="button"
            role="tab"
            id="tab-pricing-glossary"
            aria-selected={packageTab === "glossary"}
            aria-controls="panel-pricing-glossary"
            onClick={() => setPackageTab("glossary")}
            className={`btn-3d-chip shrink-0 px-3.5 py-1.5 text-xs font-semibold sm:text-sm cursor-pointer ${
              packageTab === "glossary"
                ? "border-[var(--accent)] bg-[var(--accent)] text-[var(--accent-fg)]"
                : "bg-[var(--surface)] text-[var(--text)] hover:border-[var(--accent)]"
            }`}
          >
            {isHi ? hiHome.glossarySection.title : "Tech Glossary (8)"}
          </button>
        </div>

        {/* Panel 1: Project Builds */}
        <div
          id="panel-pricing-builds"
          role="tabpanel"
          aria-labelledby="tab-pricing-builds"
          aria-hidden={packageTab !== "builds"}
          className={packageTab === "builds" ? "panel-swap mt-5" : "hidden"}
        >
          <div className="mb-4">
            <span className="font-mono text-xs font-semibold uppercase tracking-wider text-[var(--accent)]">
              {isHi ? hi.projectsEyebrow : "Project Builds"}
            </span>
            <h2 className="mt-1 text-xl font-bold tracking-tight text-[var(--text)] sm:text-2xl">
              {isHi ? hi.projectsTitle : "Websites and mobile apps"}
            </h2>
          </div>

          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {websiteAndAppTiers.map((tier, idx) => (
              <div
                key={tier.id}
                className={
                  idx === websiteAndAppTiers.length - 1
                    ? "lg:col-span-3"
                    : "h-full"
                }
              >
                <PricingCard tier={tier} />
              </div>
            ))}
          </div>
        </div>

        {/* Panel 2: Ongoing Services */}
        <div
          id="panel-pricing-growth"
          role="tabpanel"
          aria-labelledby="tab-pricing-growth"
          aria-hidden={packageTab !== "growth"}
          className={packageTab === "growth" ? "panel-swap mt-5" : "hidden"}
        >
          <div className="mb-4 max-w-2xl">
            <span className="font-mono text-xs font-semibold uppercase tracking-wider text-[var(--accent)]">
              {isHi ? hi.monthlyEyebrow : "Ongoing Services"}
            </span>
            <h2 className="mt-1 text-xl font-bold tracking-tight text-[var(--text)] sm:text-2xl">
              {isHi ? hi.monthlyTitle : "SEO and digital marketing"}
            </h2>
            <p className="mt-1 text-sm leading-relaxed text-[var(--muted)]">
              {isHi
                ? hi.monthlySubtitle
                : "Transparent ongoing growth work where ad accounts and analytics stay directly under your ownership."}
            </p>
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            {monthlyTiers.map((tier) => (
              <PricingCard key={tier.id} tier={tier} />
            ))}
          </div>
        </div>

        {/* Panel 3: Side-by-Side Comparison */}
        <div
          id="panel-pricing-compare"
          role="tabpanel"
          aria-labelledby="tab-pricing-compare"
          aria-hidden={packageTab !== "compare"}
          className={packageTab === "compare" ? "panel-swap mt-5" : "hidden"}
        >
          <div className="mb-4 max-w-2xl">
            <span className="font-mono text-xs font-semibold uppercase tracking-wider text-[var(--accent)]">
              {isHi ? hi.compareEyebrow : "Side-by-Side"}
            </span>
            <h2 className="mt-1 text-xl font-bold tracking-tight text-[var(--text)] sm:text-2xl">
              {isHi ? hi.compareTitle : "Compare website and app packages"}
            </h2>
          </div>

          <div className="overflow-x-auto rounded-xl border border-[var(--line)] bg-[var(--surface)]">
            <table className="w-full min-w-[680px] border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-[var(--line)] bg-[var(--bg)]">
                  <th className="px-4 py-3 font-mono text-xs font-semibold uppercase tracking-wider text-[var(--muted)]">
                    {displayComparisonHeaders.feature}
                  </th>
                  <th className="px-4 py-3 font-bold text-[var(--text)]">
                    {displayComparisonHeaders.staticSite}
                  </th>
                  <th className="px-4 py-3 font-bold text-[var(--accent)]">
                    {displayComparisonHeaders.businessSite}
                  </th>
                  <th className="px-4 py-3 font-bold text-[var(--text)]">
                    {displayComparisonHeaders.ecommerceSite}
                  </th>
                  <th className="px-4 py-3 font-bold text-[var(--text)]">
                    {displayComparisonHeaders.mobileApp}
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--line)]">
                {displayComparisonRows.map((row) => (
                  <tr key={row.feature} className="hover:bg-[var(--bg)]/60">
                    <th
                      scope="row"
                      className="px-4 py-2.5 font-semibold text-[var(--text)]"
                    >
                      {row.feature}
                    </th>
                    <td className="px-4 py-2.5 text-[var(--muted)]">
                      {row.staticSite}
                    </td>
                    <td className="px-4 py-2.5 font-medium text-[var(--text)]">
                      {row.businessSite}
                    </td>
                    <td className="px-4 py-2.5 text-[var(--muted)]">
                      {row.ecommerceSite}
                    </td>
                    <td className="px-4 py-2.5 text-[var(--muted)]">
                      {row.mobileApp}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Panel 4: Interactive Quick Plan Finder */}
        <div
          id="panel-pricing-finder"
          role="tabpanel"
          aria-labelledby="tab-pricing-finder"
          aria-hidden={packageTab !== "finder"}
          className={packageTab === "finder" ? "panel-swap mt-5" : "hidden"}
        >
          <div className="mb-4 max-w-2xl">
            <span className="font-mono text-xs font-semibold uppercase tracking-wider text-[var(--warm)]">
              {isHi ? hiHome.planner.eyebrow : "Quick Planner"}
            </span>
            <h2 className="mt-1 text-xl font-bold tracking-tight text-[var(--text)] sm:text-2xl">
              {isHi ? hiHome.planner.title : "Which plan do you need?"}
            </h2>
            <p className="mt-1 text-sm text-[var(--muted)]">
              {isHi
                ? hiHome.planner.subtitle
                : "Answer three quick questions to see which service and features fit your business best."}
            </p>
          </div>
          <PlanSelector />
        </div>

        {/* Panel 5: Plain-English Tech Glossary (6 + View All 8) */}
        <div
          id="panel-pricing-glossary"
          role="tabpanel"
          aria-labelledby="tab-pricing-glossary"
          aria-hidden={packageTab !== "glossary"}
          className={packageTab === "glossary" ? "panel-swap mt-5" : "hidden"}
        >
          <div className="mb-4 flex flex-wrap items-end justify-between gap-3">
            <div className="max-w-2xl">
              <span className="font-mono text-xs font-semibold uppercase tracking-wider text-[var(--accent)]">
                {isHi ? hiHome.glossarySection.eyebrow : "Plain-English Glossary"}
              </span>
              <h2 className="mt-1 text-xl font-bold tracking-tight text-[var(--text)] sm:text-2xl">
                {isHi ? hiHome.glossarySection.title : "Technology in simple words"}
              </h2>
            </div>
            {glossaryItems.length > 6 && (
              <button
                type="button"
                onClick={() => setGlossaryExpanded((prev) => !prev)}
                aria-expanded={glossaryExpanded}
                className="btn-secondary h-9 px-3.5 text-xs"
              >
                <span>
                  {glossaryExpanded
                    ? isHi
                      ? "कम दिखाएं"
                      : "Show fewer"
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
            )}
          </div>

          <div className="grid gap-3.5 md:grid-cols-2 lg:grid-cols-3">
            {glossaryItems.map((entry, idx) => {
              const gHi = hiContent.glossary[idx];
              const isHidden = idx >= 6 && !glossaryExpanded;
              return (
                <article
                  key={entry.term}
                  className={
                    isHidden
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
                      text={`${isHi ? hiHome.glossarySection.whyLabel : "Why it matters: "}${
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
        </div>
      </section>

      {/* Add-ons: show first 6 + "View All" expand button */}
      <section className="border-y border-[var(--line)] bg-[var(--surface)]/60">
        <div className="mx-auto max-w-[1180px] 2xl:max-w-[1260px] px-4 py-5 sm:px-6 sm:py-7 md:py-8">
          <div className="mb-4 flex flex-wrap items-end justify-between gap-3">
            <div className="max-w-2xl">
              <span className="font-mono text-xs font-semibold uppercase tracking-wider text-[var(--accent)]">
                {isHi ? hi.addonsEyebrow : "Optional Add-ons"}
              </span>
              <h2 className="mt-1 text-xl font-bold tracking-tight text-[var(--text)] sm:text-2xl">
                {isHi ? hi.addonsTitle : "Add only what you need"}
              </h2>
            </div>
            {displayAddons.length > 6 && (
              <button
                type="button"
                onClick={() => setAddonsExpanded((prev) => !prev)}
                aria-expanded={addonsExpanded}
                className="btn-secondary h-9 px-3.5 text-xs"
              >
                <span>
                  {addonsExpanded
                    ? isHi
                      ? "कम दिखाएं"
                      : "Show first 6"
                    : isHi
                      ? `सभी ${displayAddons.length} ऐड-ऑन देखें`
                      : `View All ${displayAddons.length} Add-ons`}
                </span>
                <ChevronDown
                  className={`h-3.5 w-3.5 transition-transform duration-150 ${
                    addonsExpanded ? "rotate-180" : ""
                  }`}
                  aria-hidden="true"
                />
              </button>
            )}
          </div>

          <div className="grid gap-3.5 md:grid-cols-2 lg:grid-cols-3">
            {displayAddons.map((addon, idx) => {
              const isHidden = idx >= 6 && !addonsExpanded;
              const isExtraFull =
                addonsExpanded &&
                displayAddons.length % 3 === 1 &&
                idx === displayAddons.length - 1;
              return (
                <article
                  key={addon.name}
                  className={
                    isHidden
                      ? "hidden"
                      : `rounded-xl border border-[var(--line)] bg-[var(--surface)] p-4 ${
                          isExtraFull
                            ? "md:col-span-2 lg:col-span-3 sm:flex sm:items-center sm:justify-between sm:gap-6"
                            : ""
                        }`
                  }
                >
                  <div className={isExtraFull ? "sm:max-w-xs shrink-0" : ""}>
                    <h3 className="text-sm font-bold text-[var(--text)] sm:text-base">
                      {addon.name}
                    </h3>
                    <p className="mt-0.5 font-mono text-xs font-semibold text-[var(--accent)]">
                      {addon.scopeNote}
                    </p>
                  </div>
                  <div className={isExtraFull ? "sm:max-w-2xl" : "mt-1.5"}>
                    <ReadMoreText
                      text={addon.notes}
                      lines={2}
                      minChars={85}
                      className="text-xs leading-relaxed text-[var(--muted)] sm:text-sm"
                    />
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Scoping, Handover & Ownership in compact 3-col / 2-col layout */}
      <section className="mx-auto max-w-[1180px] 2xl:max-w-[1260px] px-4 py-5 sm:px-6 sm:py-7 md:py-8">
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          <article className="rounded-xl border border-[var(--line)] bg-[var(--surface)] p-4 sm:p-5">
            <h2 className="text-base font-bold text-[var(--text)] sm:text-lg">
              {isHi ? hi.scopingTitle : "How project scoping works"}
            </h2>
            <ul className="mt-3 space-y-2 text-xs leading-relaxed text-[var(--muted)] sm:text-sm">
              {displayScoping.map((item) => (
                <li key={item} className="flex items-start gap-2">
                  <Check
                    className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--accent)]"
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </article>

          <article className="rounded-xl border border-[var(--line)] bg-[var(--surface)] p-4 sm:p-5">
            <h2 className="text-base font-bold text-[var(--text)] sm:text-lg">
              {isHi ? hi.handoverTitle : "Handover and documentation"}
            </h2>
            <div className="mt-3">
              <ReadMoreText
                text={displayHandover}
                lines={3}
                minChars={120}
                className="text-xs leading-relaxed text-[var(--text)] sm:text-sm"
              />
            </div>
          </article>

          <article className="rounded-xl border border-[var(--line)] bg-[var(--surface)] p-4 sm:p-5 md:col-span-2 lg:col-span-1">
            <h2 className="text-base font-bold text-[var(--text)] sm:text-lg">
              {isHi ? hi.accountsTitle : "Accounts registered in your name"}
            </h2>
            <p className="mt-1 text-xs text-[var(--muted)]">
              {isHi
                ? hi.accountsSub
                : "Domain, hosting and store accounts stay under your own credentials."}
            </p>
            <div className="mt-3 divide-y divide-[var(--line)]">
              {displayAccounts.map((r) => (
                <div key={r.item} className="py-2 first:pt-0 last:pb-0">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="text-xs font-bold text-[var(--text)] sm:text-sm">
                      {r.item}
                    </h3>
                    <span className="font-mono text-[11px] font-semibold text-[var(--accent)]">
                      {r.ownership}
                    </span>
                  </div>
                  <p className="mt-0.5 text-xs leading-relaxed text-[var(--muted)]">
                    {r.note}
                  </p>
                </div>
              ))}
            </div>
          </article>
        </div>

        <div className="mt-6 rounded-xl border border-[var(--accent)] bg-[var(--surface)] p-5 sm:flex sm:items-center sm:justify-between sm:p-6">
          <div>
            <h2 className="text-lg font-bold text-[var(--text)] sm:text-xl">
              {isHi
                ? hi.bottomTitle
                : "Need help choosing the right features"}
            </h2>
            <p className="mt-1 text-xs text-[var(--muted)] sm:text-sm">
              {isHi
                ? hi.bottomSub
                : "Send a short note on WhatsApp or ask a question on the contact page."}
            </p>
          </div>
          <div className="mt-3 flex flex-wrap gap-2.5 sm:mt-0">
            <a
              href={buildWhatsAppUrl(siteConfig.whatsappMessages.pricing)}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary h-9 px-4 text-xs sm:text-sm"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              <span>{isHi ? hi.bottomWhatsapp : "Discuss on WhatsApp"}</span>
            </a>
            <Link
              href="/contact"
              className="btn-secondary h-9 px-4 text-xs sm:text-sm"
            >
              <span>{isHi ? hi.bottomForm : "Contact form"}</span>
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
