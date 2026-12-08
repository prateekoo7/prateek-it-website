"use client";

import Image from "next/image";
import { hiContent } from "@/content/hi";
import { useLocale } from "@/lib/i18n";

export function HeroIllustration() {
  const { locale } = useLocale();
  const isHi = locale === "hi";

  return (
    <div className="relative mx-auto w-full max-w-[440px]">
      <div className="overflow-hidden rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-2 shadow-[var(--shadow-md)] transition-transform duration-300 hover:-translate-y-1">
        <div className="relative h-[195px] w-full overflow-hidden rounded-xl bg-[var(--bg)] sm:h-[235px] lg:h-[255px]">
          <Image
            src="/showcase/hero-devices.webp"
            alt="Laptop and smartphone on a clean studio desk displaying a modern business website and mobile app interface"
            fill
            priority
            sizes="(max-width: 1024px) 100vw, 440px"
            className="object-cover"
          />
        </div>

        <div className="flex items-center justify-between gap-3 px-2 pb-1 pt-2.5">
          <div className="flex items-center gap-2">
            <span
              className="h-2 w-2 rounded-full bg-[var(--accent)]"
              aria-hidden="true"
            />
            <span className="font-mono text-[11px] font-medium text-[var(--text)]">
              {isHi ? hiContent.home.heroFrameLabel : "Web & Mobile Engineering"}
            </span>
          </div>
          <span className="rounded border border-[var(--line)] bg-[var(--bg)] px-2 py-0.5 font-mono text-[10px] font-medium text-[var(--muted)]">
            {isHi ? hiContent.home.heroFrameBadge : "Desktop + Mobile"}
          </span>
        </div>
      </div>
    </div>
  );
}
