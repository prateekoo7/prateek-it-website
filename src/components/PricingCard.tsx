"use client";

import { useState } from "react";
import { Check, ChevronDown, Clock, MessageCircle, Minus } from "lucide-react";
import type { PricingTier } from "@/content/pricing";
import { buildWhatsAppUrl } from "@/content/site";
import { hiContent } from "@/content/hi";
import { useLocale } from "@/lib/i18n";

interface PricingCardProps {
  tier: PricingTier;
  compact?: boolean;
}

export function PricingCard({ tier, compact = false }: PricingCardProps) {
  const [techOpen, setTechOpen] = useState(false);
  const [allFeaturesOpen, setAllFeaturesOpen] = useState(false);
  const [scopeOpen, setScopeOpen] = useState(false);
  const { locale } = useLocale();
  const isHi = locale === "hi";
  const detailsId = `tech-details-${tier.id}`;
  const scopeId = `scope-details-${tier.id}`;

  const hiTier = (
    hiContent.pricing.tiers as Record<
      string,
      {
        name: string;
        tierSummary: string;
        scopeLabel: string;
        badge?: string;
        deliveryTime: string;
        whoItIsFor: string;
        included: string[];
        technicalDetails: string[];
        optionalAdditions: string[];
        notIncluded: string[];
        importantNote?: string;
      }
    >
  )[tier.id];
  const hiCard = hiContent.pricing.card;

  const displayScope = isHi && hiTier ? hiTier.scopeLabel : tier.scopeLabel;
  const displayName = isHi && hiTier ? hiTier.name : tier.name;
  const displayBadge = isHi
    ? hiTier?.badge ?? (tier.badge ? hiCard.mostPopular : undefined)
    : tier.badge;
  const displaySummary = isHi && hiTier ? hiTier.tierSummary : tier.tierSummary;
  const displayDelivery =
    isHi && hiTier ? hiTier.deliveryTime : tier.deliveryTime;
  const displayWho = isHi && hiTier ? hiTier.whoItIsFor : tier.whoItIsFor;
  const displayIncluded = isHi && hiTier ? hiTier.included : tier.included;
  const displayTech =
    isHi && hiTier ? hiTier.technicalDetails : tier.technicalDetails;
  const displayOptional =
    isHi && hiTier ? hiTier.optionalAdditions : tier.optionalAdditions;
  const displayNotIncluded =
    isHi && hiTier ? hiTier.notIncluded : tier.notIncluded;
  const displayNote =
    isHi && hiTier && "importantNote" in hiTier
      ? hiTier.importantNote
      : tier.importantNote;

  const hasExtraFeatures = displayIncluded.length > 4;

  return (
    <article
      id={tier.id}
      className={`relative flex h-full flex-col rounded-xl border bg-[var(--surface)] p-4 sm:p-5 transition-shadow ${
        tier.badge
          ? "border-[var(--accent)] shadow-[var(--shadow-md)]"
          : "border-[var(--line)] shadow-[var(--shadow-sm)]"
      }`}
    >
      <div className="flex items-start justify-between gap-2.5">
        <div>
          <span className="inline-block rounded bg-[var(--secondary-soft)] px-2 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-[var(--secondary-text)]">
            {displayScope}
          </span>
          <h3 className="mt-1.5 text-lg font-bold tracking-tight text-[var(--text)] sm:text-xl">
            {displayName}
          </h3>
        </div>
        {displayBadge && (
          <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-[#BA7517] bg-[#BA7517]/15 px-2.5 py-0.5 text-xs font-bold tracking-tight text-[var(--text)]">
            <span
              className="h-1.5 w-1.5 rounded-full bg-[#BA7517]"
              aria-hidden="true"
            />
            <span>{displayBadge}</span>
          </span>
        )}
      </div>

      <div className="mt-2.5 border-b border-[var(--line)] pb-3">
        <p className="text-sm font-medium text-[var(--text)]">{displaySummary}</p>
        <p className="mt-1.5 inline-flex items-center gap-1.5 text-xs font-medium text-[var(--muted)]">
          <Clock className="h-3.5 w-3.5 text-[var(--accent)]" aria-hidden="true" />
          <span>{displayDelivery}</span>
        </p>
      </div>

      <p className="mt-3 text-xs leading-relaxed text-[var(--muted)] sm:text-sm">
        <span className="font-semibold text-[var(--text)]">
          {isHi ? hiCard.bestFor : "Best for: "}
        </span>
        {displayWho}
      </p>

      <div className="mt-3.5">
        <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[var(--muted)]">
          {isHi ? hiCard.included : "What is included"}
        </p>
        <ul className="mt-2 space-y-1.5 text-xs text-[var(--text)] sm:text-sm">
          {displayIncluded.map((item, idx) => (
            <li
              key={item}
              className={
                !allFeaturesOpen && idx >= 4
                  ? "hidden"
                  : "flex items-start gap-2"
              }
            >
              <Check
                className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--accent)] sm:h-4 sm:w-4"
                aria-hidden="true"
              />
              <span>{item}</span>
            </li>
          ))}
        </ul>
        {hasExtraFeatures && (
          <button
            type="button"
            onClick={() => setAllFeaturesOpen((prev) => !prev)}
            aria-expanded={allFeaturesOpen}
            className="mt-2 inline-flex items-center gap-1 font-mono text-[11px] font-semibold text-[var(--accent)] hover:underline cursor-pointer"
          >
            <span>
              {allFeaturesOpen
                ? isHi
                  ? "कम फीचर्स दिखाएं"
                  : "Show fewer features"
                : isHi
                  ? `सभी ${displayIncluded.length} फीचर्स देखें`
                  : `Show all ${displayIncluded.length} features`}
            </span>
            <ChevronDown
              className={`h-3 w-3 transition-transform duration-150 ${
                allFeaturesOpen ? "rotate-180" : ""
              }`}
              aria-hidden="true"
            />
          </button>
        )}
      </div>

      {/* Expandable technical details (preserved in DOM via hidden) */}
      <div className="mt-3.5 border-t border-[var(--line)] pt-2.5">
        <button
          type="button"
          aria-expanded={techOpen}
          aria-controls={detailsId}
          onClick={() => setTechOpen((prev) => !prev)}
          className="btn-3d-chip flex w-full items-center justify-between bg-[var(--bg)] px-3 py-1.5 text-left font-mono text-xs font-semibold text-[var(--secondary)] hover:border-[var(--secondary)] cursor-pointer"
        >
          <span>{isHi ? hiCard.techDetails : "Technical details"}</span>
          <ChevronDown
            className={`h-4 w-4 transition-transform duration-150 ${
              techOpen ? "rotate-180" : ""
            }`}
            aria-hidden="true"
          />
        </button>
        <ul
          id={detailsId}
          className={
            techOpen
              ? "panel-swap mt-2 space-y-1.5 rounded-lg border border-[var(--line)] bg-[var(--bg)] p-3 font-mono text-xs text-[var(--muted)]"
              : "hidden"
          }
        >
          {displayTech.map((detail) => (
            <li key={detail} className="flex items-start gap-2">
              <span className="text-[var(--accent)]" aria-hidden="true">
                •
              </span>
              <span>{detail}</span>
            </li>
          ))}
        </ul>
      </div>

      {!compact && (
        <div className="mt-2.5 border-t border-[var(--line)] pt-2.5">
          <button
            type="button"
            aria-expanded={scopeOpen}
            aria-controls={scopeId}
            onClick={() => setScopeOpen((prev) => !prev)}
            className="btn-3d-chip flex w-full items-center justify-between bg-[var(--bg)] px-3 py-1.5 text-left font-mono text-xs font-semibold text-[var(--text)] hover:border-[var(--accent)] cursor-pointer"
          >
            <span>
              {isHi
                ? "ऑप्शनल ऐड-ऑन और क्या शामिल नहीं है"
                : "Optional additions & exclusions"}
            </span>
            <ChevronDown
              className={`h-4 w-4 transition-transform duration-150 ${
                scopeOpen ? "rotate-180" : ""
              }`}
              aria-hidden="true"
            />
          </button>
          <div
            id={scopeId}
            className={scopeOpen ? "panel-swap mt-3 space-y-3 text-xs" : "hidden"}
          >
            <div>
              <p className="font-mono font-semibold uppercase tracking-wider text-[var(--muted)]">
                {isHi ? hiCard.optional : "Optional additions"}
              </p>
              <ul className="mt-1.5 space-y-1 text-[var(--muted)]">
                {displayOptional.map((item) => (
                  <li key={item} className="flex items-start gap-1.5">
                    <span aria-hidden="true">+</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <p className="font-mono font-semibold uppercase tracking-wider text-[var(--muted)]">
                {isHi ? hiCard.notIncluded : "Not included"}
              </p>
              <ul className="mt-1.5 space-y-1 text-[var(--muted)]">
                {displayNotIncluded.map((item) => (
                  <li key={item} className="flex items-start gap-1.5">
                    <Minus className="mt-0.5 h-3 w-3 shrink-0" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {displayNote && (
              <p className="rounded-lg border border-[var(--line)] bg-[var(--bg)] p-3 text-xs leading-relaxed text-[var(--text)]">
                {displayNote}
              </p>
            )}
          </div>
        </div>
      )}

      <div className="mt-auto pt-4">
        <a
          href={buildWhatsAppUrl(tier.whatsappMessage)}
          target="_blank"
          rel="noopener noreferrer"
          className={
            tier.badge
              ? "btn-primary h-10 w-full px-4 text-sm"
              : "btn-secondary h-10 w-full px-4 text-sm"
          }
        >
          <MessageCircle className="h-4 w-4" aria-hidden="true" />
          <span>{isHi ? hiCard.cta : "Enquire About This Plan"}</span>
        </a>
      </div>
    </article>
  );
}
