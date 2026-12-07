"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Check, MessageCircle } from "lucide-react";
import { showcaseItems } from "@/content/showcase";
import { buildWhatsAppUrl } from "@/content/site";
import { hiContent } from "@/content/hi";
import { useLocale } from "@/lib/i18n";

export function ShowcaseSection() {
  const [activeId, setActiveId] = useState(showcaseItems[0].id);
  const { locale } = useLocale();
  const isHi = locale === "hi";
  const active =
    showcaseItems.find((item) => item.id === activeId) ?? showcaseItems[0];
  const hiItem =
    hiContent.showcaseItems[
      active.id as keyof typeof hiContent.showcaseItems
    ];

  return (
    <div className="rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-4 shadow-[var(--shadow-md)] sm:p-6 lg:p-8">
      {/* Category selector tabs with 3D tactile feel */}
      <div
        role="tablist"
        aria-label="Design showcase categories"
        className="flex flex-wrap gap-2.5 border-b border-[var(--line)] pb-5"
      >
        {showcaseItems.map((item) => {
          const selected = item.id === active.id;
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
              onClick={() => setActiveId(item.id)}
              className={`btn-3d-chip px-4 py-2 text-sm font-semibold cursor-pointer ${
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

      {/* Active showcase panel with smooth swap motion */}
      <div
        key={active.id}
        role="tabpanel"
        id={`showcase-panel-${active.id}`}
        aria-labelledby={`showcase-tab-${active.id}`}
        className="panel-swap mt-6 grid gap-8 lg:grid-cols-12 lg:items-center"
      >
        {/* Browser / Studio Preview Frame */}
        <div className="lg:col-span-7">
          <div className="overflow-hidden rounded-xl border border-[var(--line)] bg-[var(--bg)] shadow-[var(--shadow-md)]">
            <div className="flex items-center justify-between border-b border-[var(--line)] bg-[var(--surface-tint)] px-4 py-2.5">
              <div className="flex items-center gap-1.5" aria-hidden="true">
                <span className="h-2.5 w-2.5 rounded-full bg-[#E06C5A]" />
                <span className="h-2.5 w-2.5 rounded-full bg-[#E2A348]" />
                <span className="h-2.5 w-2.5 rounded-full bg-[#4BB584]" />
              </div>
              <span className="rounded border border-[var(--line)] bg-[var(--surface)] px-3 py-0.5 font-mono text-[11px] text-[var(--muted)]">
                {isHi && hiItem ? hiItem.category : active.category}
              </span>
              <span className="rounded bg-[var(--secondary-soft)] px-2 py-0.5 font-mono text-[10px] font-semibold text-[var(--secondary-text)]">
                UI Preview
              </span>
            </div>

            <div className="relative aspect-video w-full bg-[var(--bg)]">
              <Image
                src={active.imageSrc}
                alt={active.imageAlt}
                fill
                sizes="(max-width: 1024px) 100vw, 680px"
                className="object-cover object-top"
                priority={active.id === showcaseItems[0].id}
              />
            </div>
          </div>
        </div>

        {/* Details & CTA */}
        <div className="flex flex-col justify-between lg:col-span-5">
          <div>
            <p className="inline-block rounded-md bg-[var(--secondary-soft)] px-2.5 py-1 font-mono text-[11px] font-semibold uppercase tracking-wider text-[var(--secondary-text)]">
              {isHi && hiItem ? hiItem.builtFor : active.builtFor}
            </p>
            <h3 className="mt-3 text-2xl font-bold tracking-tight text-[var(--text)]">
              {isHi && hiItem ? hiItem.title : active.title}
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-[var(--muted)]">
              {isHi && hiItem ? hiItem.subtitle : active.subtitle}
            </p>

            <div className="mt-5 border-t border-[var(--line)] pt-4">
              <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[var(--muted)]">
                {isHi
                  ? hiContent.home.showcase.highlightsHeading
                  : "Key UI & Conversion Features"}
              </p>
              <ul className="mt-3 space-y-2.5 text-sm text-[var(--text)]">
                {(isHi && hiItem ? hiItem.highlights : active.highlights).map(
                  (point) => (
                    <li key={point} className="flex items-start gap-2">
                      <Check
                        className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent)]"
                        aria-hidden="true"
                      />
                      <span>{point}</span>
                    </li>
                  )
                )}
              </ul>
            </div>
          </div>

          <div className="mt-7 flex flex-col gap-3 sm:flex-row lg:flex-col">
            <a
              href={buildWhatsAppUrl(active.whatsappMessage)}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary h-11 px-5 text-sm"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              <span>
                {isHi
                  ? hiContent.home.showcase.btnSimilar
                  : "Request a Similar Design"}
              </span>
            </a>
            <Link
              href={active.detailHref}
              className="btn-secondary h-11 px-4 text-sm"
            >
              <span>
                {isHi
                  ? hiContent.home.showcase.btnDetails
                  : "Explore Service Details"}
              </span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
