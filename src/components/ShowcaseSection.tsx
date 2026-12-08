"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Check,
  ChevronLeft,
  ChevronRight,
  MessageCircle,
  Play,
} from "lucide-react";
import { showcaseItems } from "@/content/showcase";
import { buildWhatsAppUrl } from "@/content/site";
import { hiContent } from "@/content/hi";
import { useLocale } from "@/lib/i18n";
import { ReadMoreText } from "@/components/ReadMoreText";
import { ShowcaseDemoModal } from "@/components/ShowcaseDemoModal";

export function ShowcaseSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [demoId, setDemoId] = useState<string | null>(null);
  const { locale } = useLocale();
  const isHi = locale === "hi";
  const total = showcaseItems.length;

  const goPrev = () => setActiveIndex((prev) => (prev - 1 + total) % total);
  const goNext = () => setActiveIndex((prev) => (prev + 1) % total);

  const activeItem = showcaseItems[activeIndex];
  const activeHi =
    hiContent.showcaseItems[
      activeItem.id as keyof typeof hiContent.showcaseItems
    ];
  const activeDemoTitle = isHi && activeHi ? activeHi.title : activeItem.title;

  return (
    <>
      <div className="rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-4 shadow-[var(--shadow-md)] sm:p-5">
        {/* Carousel tabs + prev/next controls */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--line)] pb-4">
          <div
            role="tablist"
            aria-label="Design showcase categories"
            className="no-scrollbar flex flex-1 items-center gap-2 overflow-x-auto pb-0.5"
          >
            {showcaseItems.map((item, idx) => {
              const selected = idx === activeIndex;
              const itemHi =
                hiContent.showcaseItems[
                  item.id as keyof typeof hiContent.showcaseItems
                ];
              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  aria-controls={`showcase-panel-${item.id}`}
                  id={`showcase-tab-${item.id}`}
                  onClick={() => setActiveIndex(idx)}
                  className={`btn-3d-chip shrink-0 px-3 py-1.5 text-xs font-semibold sm:text-sm cursor-pointer ${
                    selected
                      ? "border-[var(--accent)] bg-[var(--accent)] text-[var(--accent-fg)]"
                      : "bg-[var(--bg)] text-[var(--text)] hover:border-[var(--accent)] hover:text-[var(--accent)]"
                  }`}
                >
                  {isHi && itemHi ? itemHi.tabLabel : item.tabLabel}
                </button>
              );
            })}
          </div>

          <div className="flex shrink-0 items-center gap-1.5">
            <button
              type="button"
              onClick={goPrev}
              aria-label={isHi ? "पिछला डिज़ाइन" : "Previous showcase"}
              className="btn-3d-chip flex h-8 w-8 items-center justify-center bg-[var(--bg)] text-[var(--text)] cursor-pointer"
            >
              <ChevronLeft className="h-4 w-4" aria-hidden="true" />
            </button>
            <span className="rounded border border-[var(--line)] bg-[var(--bg)] px-2 py-0.5 font-mono text-[11px] font-semibold tabular-nums text-[var(--muted)]">
              0{activeIndex + 1} / 0{total}
            </span>
            <button
              type="button"
              onClick={goNext}
              aria-label={isHi ? "अगला डिज़ाइन" : "Next showcase"}
              className="btn-3d-chip flex h-8 w-8 items-center justify-center bg-[var(--bg)] text-[var(--text)] cursor-pointer"
            >
              <ChevronRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* All panels stay mounted in DOM; inactive panels hidden cleanly */}
        {showcaseItems.map((item, idx) => {
          const isActive = idx === activeIndex;
          const itemHi =
            hiContent.showcaseItems[
              item.id as keyof typeof hiContent.showcaseItems
            ];
          const title = isHi && itemHi ? itemHi.title : item.title;
          const subtitle = isHi && itemHi ? itemHi.subtitle : item.subtitle;
          const builtFor = isHi && itemHi ? itemHi.builtFor : item.builtFor;
          const category = isHi && itemHi ? itemHi.category : item.category;
          const highlights =
            isHi && itemHi ? itemHi.highlights : item.highlights;

          return (
            <div
              key={item.id}
              role="tabpanel"
              id={`showcase-panel-${item.id}`}
              aria-labelledby={`showcase-tab-${item.id}`}
              aria-hidden={!isActive}
              className={
                isActive
                  ? "panel-swap mt-4 grid gap-5 lg:grid-cols-12 lg:items-center"
                  : "hidden"
              }
            >
              {/* Preview frame with capped image height */}
              <div className="lg:col-span-6">
                <div className="overflow-hidden rounded-xl border border-[var(--line)] bg-[var(--bg)] shadow-[var(--shadow-sm)]">
                  <div className="flex items-center justify-between border-b border-[var(--line)] bg-[var(--surface-tint)] px-3.5 py-2">
                    <div className="flex items-center gap-1.5" aria-hidden="true">
                      <span className="h-2 w-2 rounded-full bg-[#E06C5A]" />
                      <span className="h-2 w-2 rounded-full bg-[#E2A348]" />
                      <span className="h-2 w-2 rounded-full bg-[#4BB584]" />
                    </div>
                    <span className="rounded border border-[var(--line)] bg-[var(--surface)] px-2.5 py-0.5 font-mono text-[10px] text-[var(--muted)]">
                      {category}
                    </span>
                    <button
                      type="button"
                      onClick={() => setDemoId(item.id)}
                      className="rounded bg-[var(--accent-soft)] px-2 py-0.5 font-mono text-[10px] font-semibold text-[var(--accent-soft-text)] hover:underline cursor-pointer"
                    >
                      {isHi ? "लाइव डेमो" : "Try Demo"}
                    </button>
                  </div>

                  <div className="relative h-[190px] w-full bg-[var(--bg)] sm:h-[225px] lg:h-[250px]">
                    <Image
                      src={item.imageSrc}
                      alt={item.imageAlt}
                      fill
                      priority={idx === 0}
                      loading={idx === 0 ? undefined : "lazy"}
                      sizes="(max-width: 1024px) 100vw, 560px"
                      className="object-cover object-top"
                    />
                  </div>
                </div>
              </div>

              {/* Details & CTA */}
              <div className="flex flex-col justify-between lg:col-span-6">
                <div>
                  <p className="inline-block rounded-md bg-[var(--secondary-soft)] px-2 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-[var(--secondary-text)]">
                    {builtFor}
                  </p>
                  <h3 className="mt-2 text-xl font-bold tracking-tight text-[var(--text)] sm:text-2xl">
                    {title}
                  </h3>
                  <div className="mt-1.5">
                    <ReadMoreText text={subtitle} lines={2} />
                  </div>

                  <div className="mt-3.5 border-t border-[var(--line)] pt-3">
                    <p className="font-mono text-[10px] font-semibold uppercase tracking-wider text-[var(--muted)]">
                      {isHi
                        ? hiContent.home.showcase.highlightsHeading
                        : "Key UI & Conversion Features"}
                    </p>
                    <ul className="mt-2 grid gap-1.5 text-xs text-[var(--text)] sm:grid-cols-2">
                      {highlights.map((point) => (
                        <li key={point} className="flex items-start gap-1.5">
                          <Check
                            className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--accent)]"
                            aria-hidden="true"
                          />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="mt-4 flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={() => setDemoId(item.id)}
                    className="btn-3d-chip inline-flex h-10 items-center gap-1.5 border-[var(--secondary)] bg-[var(--secondary-soft)] px-3.5 text-xs font-bold text-[var(--secondary-text)] sm:text-sm cursor-pointer"
                  >
                    <Play className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
                    <span>
                      {isHi ? "इंटरैक्टिव डेमो देखें" : "Try Interactive Demo"}
                    </span>
                  </button>
                  <a
                    href={buildWhatsAppUrl(item.whatsappMessage)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-primary h-10 px-3.5 text-xs sm:text-sm"
                  >
                    <MessageCircle className="h-4 w-4" aria-hidden="true" />
                    <span>
                      {isHi
                        ? hiContent.home.showcase.btnSimilar
                        : "Request a Similar Design"}
                    </span>
                  </a>
                  <Link
                    href={item.detailHref}
                    className="btn-secondary h-10 px-3.5 text-xs sm:text-sm"
                  >
                    <span>{isHi ? "डिटेल्स" : "Details"}</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </div>
          );
        })}

        {/* Dots */}
        <div className="mt-4 flex items-center justify-center gap-1.5 border-t border-[var(--line)] pt-3">
          {showcaseItems.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setActiveIndex(idx)}
              aria-label={`Slide ${idx + 1}: ${item.tabLabel}`}
              className={`h-2 rounded-full transition-all cursor-pointer ${
                idx === activeIndex
                  ? "w-6 bg-[var(--accent)]"
                  : "w-2 bg-[var(--line-depth)] hover:bg-[var(--muted)]"
              }`}
            />
          ))}
        </div>
      </div>

      <ShowcaseDemoModal
        demoId={demoId}
        demoTitle={activeDemoTitle}
        onClose={() => setDemoId(null)}
      />
    </>
  );
}
