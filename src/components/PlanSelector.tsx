"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Check,
  MessageCircle,
  RotateCcw,
} from "lucide-react";
import { buildWhatsAppUrl } from "@/content/site";
import { hiContent } from "@/content/hi";
import { useLocale } from "@/lib/i18n";

type GoalOption = "show" | "sell" | "app" | "grow";
type SecondOption =
  | "yes"
  | "no"
  | "unsure"
  | "has-site"
  | "no-site"
  | "maps-only";
type ScaleOption = "starter" | "standard" | "full" | "unsure";

type RecKey = keyof typeof hiContent.planSelector.recs;

interface Recommendation {
  key: RecKey;
  planName: string;
  keyHighlights: string;
  timeline: string;
  whyItFits: string;
  href: string;
  ctaLabel: string;
}

const goalLabels: Record<GoalOption, string> = {
  show: "Show my business online",
  sell: "Sell products online",
  app: "Build a customer app",
  grow: "Get more customers",
};

const secondLabels: Record<SecondOption, string> = {
  yes: "Yes, I want to edit content myself",
  no: "No, occasional developer updates are fine",
  unsure: "Not sure yet",
  "has-site": "Yes, I already have a website",
  "no-site": "No, I need a website first",
  "maps-only": "Only Google Maps or social media right now",
};

const scaleLabels: Record<ScaleOption, string> = {
  starter: "Simple & fast setup",
  standard: "Editable & growth-ready",
  full: "Online orders or custom workflow",
  unsure: "Not sure yet",
};

function getRecommendation(
  goal: GoalOption,
  second: SecondOption,
  scale: ScaleOption
): Recommendation {
  if (goal === "show") {
    if (second === "no" && (scale === "starter" || scale === "unsure")) {
      return {
        key: "basicStatic",
        planName: "Basic static website",
        keyHighlights: "Up to 5 pages · Call & WhatsApp · Fast mobile layout",
        timeline: "5–7 working days",
        whyItFits:
          "You get a clean, trustworthy online presence with Call and WhatsApp buttons without needing a CMS dashboard you do not plan to edit yourself.",
        href: "/pricing#basic-static",
        ctaLabel: "View Basic static features",
      };
    }

    if (scale === "starter" && second === "yes") {
      return {
        key: "basicOrBusiness",
        planName: "Basic static website (or Business website with CMS)",
        keyHighlights: "Mobile-first pages · Enquiry form · Optional CMS",
        timeline: "5–15 working days",
        whyItFits:
          "If you only update text rarely, Basic static keeps things simple. If self-editing notices or pages is important, the Business website includes an easy CMS.",
        href: "/pricing#business-website",
        ctaLabel: "Compare website features",
      };
    }

    return {
      key: "business",
      planName: "Business website",
      keyHighlights: "Up to 12 pages · Easy CMS · SEO schema & Analytics",
      timeline: "10–15 working days",
      whyItFits:
        "You get multi-page service breakdowns, an easy dashboard to update text or photos yourself, and structured SEO setup.",
      href: "/pricing#business-website",
      ctaLabel: "View Business website features",
    };
  }

  if (goal === "sell") {
    if (scale === "starter") {
      return {
        key: "catalogOrEcom",
        planName: "Business website with WhatsApp order catalog (or E-commerce)",
        keyHighlights: "Product showcase · Direct WhatsApp ordering · Upgradable",
        timeline: "2–5 weeks",
        whyItFits:
          "If you want to launch quickly with a simple catalog and take orders on WhatsApp first, a Business catalog works well; you can add full Razorpay checkout anytime.",
        href: "/pricing#ecommerce-website",
        ctaLabel: "Compare store options",
      };
    }

    return {
      key: "ecommerce",
      planName: "E-commerce website",
      keyHighlights: "Product variants · Cart & UPI checkout · Order dashboard",
      timeline: "3–5 weeks",
      whyItFits:
        "Built for selling online with product categories, cart, UPI/card checkout via Razorpay or Cashfree, and an admin panel to manage stock and orders.",
      href: "/pricing#ecommerce-website",
      ctaLabel: "View E-commerce features",
    };
  }

  if (goal === "app") {
    if (scale === "starter") {
      return {
        key: "mobileWebFirst",
        planName: "Mobile-first Business website (recommended before an app)",
        keyHighlights: "Instant browser access · No app store install required",
        timeline: "10–15 working days",
        whyItFits:
          "When customers only check services or contact details occasionally, a fast mobile website gets you live sooner without requiring Play Store or App Store setup.",
        href: "/services/mobile-app-development",
        ctaLabel: "Explore app & web options",
      };
    }

    return {
      key: "mobileApp",
      planName: "Mobile app (Android and iOS)",
      keyHighlights: "Android & iOS · OTP login · Push notifications · Admin panel",
      timeline: "6–12 weeks",
      whyItFits:
        "A dedicated Android and iOS app fits repeat customer bookings, orders or notifications. We map exact screens and workflows together before starting.",
      href: "/pricing#mobile-app",
      ctaLabel: "View Mobile app features",
    };
  }

  if (second === "no-site") {
    return {
      key: "businessPlusSeo",
      planName: "Business website + Local SEO",
      keyHighlights: "Conversion-ready pages · Google Business & search setup",
      timeline: "Website in 10–15 days, SEO over 3–6 months",
      whyItFits:
        "Ads and SEO convert poorly without a clear landing page. Building a fast website first gives search visitors and ad clicks a trustworthy place to enquire.",
      href: "/services/seo",
      ctaLabel: "See SEO & website approach",
    };
  }

  if (second === "maps-only") {
    return {
      key: "localSeoOrSocial",
      planName: "Local SEO or Social media management",
      keyHighlights: "Google Business Profile · Local citations · Branded posts",
      timeline: "Monthly service",
      whyItFits:
        "Optimizing your Google Business Profile and social pages helps customers find your phone number, reviews and services even before a full website.",
      href: "/pricing#local-seo",
      ctaLabel: "View Local SEO features",
    };
  }

  if (scale === "full") {
    return {
      key: "growthAndAds",
      planName: "Growth SEO + Meta and Google Ads management",
      keyHighlights: "Monthly SEO content · Targeted Search & Meta Ads · GA4",
      timeline: "Ads live in 5–7 days; SEO builds over 3–6 months",
      whyItFits:
        "Combining targeted ads for immediate enquiries with Growth SEO builds long-term organic visibility without relying on paid clicks forever.",
      href: "/services/digital-marketing",
      ctaLabel: "View Marketing & SEO features",
    };
  }

  return {
    key: "seoOrAds",
    planName: "Local SEO or Meta & Google Ads management",
    keyHighlights: "Google Maps visibility · Enquiry-focused ad tracking",
    timeline: "Ads in 5–7 days; SEO in 3–6 months",
    whyItFits:
      "Since you already have a website, focused Local SEO builds steady Google visibility while optional Meta or Google Ads bring faster enquiries.",
    href: "/pricing#local-seo",
    ctaLabel: "View SEO & Ads features",
  };
}

export function PlanSelector() {
  const [goal, setGoal] = useState<GoalOption | null>("show");
  const [second, setSecond] = useState<SecondOption | null>("yes");
  const [scale, setScale] = useState<ScaleOption | null>("standard");
  const { locale } = useLocale();
  const isHi = locale === "hi";
  const hi = hiContent.planSelector;

  const handleGoalSelect = (nextGoal: GoalOption) => {
    setGoal(nextGoal);
    if (nextGoal === "grow") {
      if (
        second === "yes" ||
        second === "no" ||
        second === "unsure" ||
        !second
      ) {
        setSecond("has-site");
      }
    } else {
      if (
        second === "has-site" ||
        second === "no-site" ||
        second === "maps-only" ||
        !second
      ) {
        setSecond("yes");
      }
    }
  };

  const reset = () => {
    setGoal("show");
    setSecond("yes");
    setScale("standard");
  };

  const isMarketingGoal = goal === "grow";
  const secondOptions: { id: SecondOption; label: string }[] = isMarketingGoal
    ? [
        {
          id: "has-site",
          label: isHi ? hi.secondOptions["has-site"] : secondLabels["has-site"],
        },
        {
          id: "no-site",
          label: isHi ? hi.secondOptions["no-site"] : secondLabels["no-site"],
        },
        {
          id: "maps-only",
          label: isHi
            ? hi.secondOptions["maps-only"]
            : secondLabels["maps-only"],
        },
      ]
    : [
        { id: "yes", label: isHi ? hi.secondOptions.yes : secondLabels.yes },
        { id: "no", label: isHi ? hi.secondOptions.no : secondLabels.no },
        {
          id: "unsure",
          label: isHi ? hi.secondOptions.unsure : secondLabels.unsure,
        },
      ];

  const recommendation =
    goal && second && scale ? getRecommendation(goal, second, scale) : null;
  const hiRec = recommendation ? hi.recs[recommendation.key] : null;

  const whatsappMessage =
    goal && second && scale && recommendation
      ? `Hello Prateek, I used your plan selector:\n1. Goal: ${goalLabels[goal]}\n2. ${
          isMarketingGoal ? "Current website" : "Edit content myself"
        }: ${secondLabels[second]}\n3. Feature scope: ${
          scaleLabels[scale]
        }\nRecommended plan: ${recommendation.planName}. Please guide me on next steps.`
      : "Hello Prateek, I would like help picking the right plan for my business.";

  return (
    <div className="rounded-xl border border-[var(--line)] bg-[var(--surface)] p-5 shadow-xs sm:p-8">
      <div className="grid gap-8 lg:grid-cols-12 lg:items-start">
        <div className="space-y-6 lg:col-span-7">
          {/* Question 1 */}
          <fieldset>
            <legend className="text-sm font-bold text-[var(--text)]">
              <span className="mr-2 inline-flex h-5 w-6 items-center justify-center rounded bg-[var(--secondary-soft)] font-mono text-[11px] font-bold text-[var(--secondary-text)]">
                01
              </span>
              {isHi ? hi.q1Label : "What do you want to do?"}
            </legend>
            <div className="mt-3 grid gap-2.5 sm:grid-cols-2">
              {(Object.keys(goalLabels) as GoalOption[]).map((key) => {
                const selected = goal === key;
                return (
                  <button
                    key={key}
                    type="button"
                    aria-pressed={selected}
                    onClick={() => handleGoalSelect(key)}
                    className={`btn-3d-chip flex items-center justify-between px-3.5 py-2.5 text-left text-sm font-semibold cursor-pointer ${
                      selected
                        ? "border-[var(--accent)] bg-[var(--accent-soft)] text-[var(--accent-soft-text)]"
                        : "bg-[var(--bg)] text-[var(--text)] hover:border-[var(--accent)]"
                    }`}
                  >
                    <span>{isHi ? hi.goals[key] : goalLabels[key]}</span>
                    {selected && (
                      <Check
                        className="h-4 w-4 shrink-0 text-[var(--accent)]"
                        aria-hidden="true"
                      />
                    )}
                  </button>
                );
              })}
            </div>
          </fieldset>

          {/* Question 2 (branched) */}
          <fieldset>
            <legend className="text-sm font-bold text-[var(--text)]">
              <span className="mr-2 inline-flex h-5 w-6 items-center justify-center rounded bg-[var(--secondary-soft)] font-mono text-[11px] font-bold text-[var(--secondary-text)]">
                02
              </span>
              {isMarketingGoal
                ? isHi
                  ? hi.q2MarketingLabel
                  : "Do you already have a website?"
                : isHi
                  ? hi.q2ContentLabel
                  : "Do you want to edit content yourself?"}
            </legend>
            <div className="mt-3 grid gap-2.5 sm:grid-cols-3">
              {secondOptions.map((opt) => {
                const selected = second === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    aria-pressed={selected}
                    onClick={() => setSecond(opt.id)}
                    className={`btn-3d-chip flex items-center justify-between gap-2 px-3.5 py-2.5 text-left text-sm font-semibold cursor-pointer ${
                      selected
                        ? "border-[var(--accent)] bg-[var(--accent-soft)] text-[var(--accent-soft-text)]"
                        : "bg-[var(--bg)] text-[var(--text)] hover:border-[var(--accent)]"
                    }`}
                  >
                    <span>{opt.label}</span>
                    {selected && (
                      <Check
                        className="h-4 w-4 shrink-0 text-[var(--accent)]"
                        aria-hidden="true"
                      />
                    )}
                  </button>
                );
              })}
            </div>
          </fieldset>

          {/* Question 3 */}
          <fieldset>
            <legend className="text-sm font-bold text-[var(--text)]">
              <span className="mr-2 inline-flex h-5 w-6 items-center justify-center rounded bg-[var(--secondary-soft)] font-mono text-[11px] font-bold text-[var(--secondary-text)]">
                03
              </span>
              {isHi ? hi.q3Label : "What level of features do you need?"}
            </legend>
            <div className="mt-3 flex flex-wrap gap-2.5">
              {(Object.keys(scaleLabels) as ScaleOption[]).map((key) => {
                const selected = scale === key;
                return (
                  <button
                    key={key}
                    type="button"
                    aria-pressed={selected}
                    onClick={() => setScale(key)}
                    className={`btn-3d-chip px-3.5 py-2 text-sm font-semibold cursor-pointer ${
                      selected
                        ? "border-[var(--accent)] bg-[var(--accent-soft)] text-[var(--accent-soft-text)]"
                        : "bg-[var(--bg)] text-[var(--text)] hover:border-[var(--accent)]"
                    }`}
                  >
                    {isHi ? hi.scales[key] : scaleLabels[key]}
                  </button>
                );
              })}
            </div>
          </fieldset>
        </div>

        {/* Recommendation panel */}
        <div
          className="rounded-xl border border-[var(--accent)] bg-[var(--bg)] p-5 sm:p-6 lg:col-span-5"
          aria-live="polite"
        >
          <div className="flex items-center justify-between gap-2">
            <span className="font-mono text-xs font-semibold uppercase tracking-wider text-[var(--accent)]">
              {isHi ? hi.recEyebrow : "Recommended fit"}
            </span>
            <button
              type="button"
              onClick={reset}
              className="btn-3d-chip inline-flex items-center gap-1 bg-[var(--surface)] px-2.5 py-1 text-xs font-medium text-[var(--muted)] hover:text-[var(--text)] cursor-pointer"
            >
              <RotateCcw className="h-3 w-3" aria-hidden="true" />
              <span>{isHi ? hi.reset : "Reset"}</span>
            </button>
          </div>

          {recommendation && (
            <div key={recommendation.planName} className="panel-swap mt-3">
              <h3 className="text-xl font-bold tracking-tight text-[var(--text)]">
                {isHi && hiRec ? hiRec.planName : recommendation.planName}
              </h3>
              <p className="mt-1 font-mono text-xs font-semibold text-[var(--accent)]">
                {isHi && hiRec
                  ? hiRec.keyHighlights
                  : recommendation.keyHighlights}
              </p>
              <p className="mt-1 text-xs text-[var(--muted)]">
                {isHi ? hi.timelineLabel : "Typical timeline:"}{" "}
                {isHi && hiRec ? hiRec.timeline : recommendation.timeline}
              </p>

              <div className="mt-4 border-t border-[var(--line)] pt-4">
                <p className="text-xs font-semibold uppercase tracking-wider text-[var(--muted)]">
                  {isHi ? hi.whyLabel : "Why this fits"}
                </p>
                <p className="mt-1.5 text-sm leading-relaxed text-[var(--text)]">
                  {isHi && hiRec ? hiRec.whyItFits : recommendation.whyItFits}
                </p>
              </div>

              <div className="mt-6 flex flex-col gap-2.5">
                <a
                  href={buildWhatsAppUrl(whatsappMessage)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary h-11 px-4 text-sm"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  <span>
                    {isHi ? hi.sendWhatsapp : "Send Plan on WhatsApp"}
                  </span>
                </a>
                <Link
                  href={recommendation.href}
                  className="btn-secondary h-10 px-4 text-sm"
                >
                  <span>
                    {isHi && hiRec ? hiRec.ctaLabel : recommendation.ctaLabel}
                  </span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
