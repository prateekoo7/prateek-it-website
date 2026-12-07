"use client";

import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { hiContent } from "@/content/hi";
import { useLocale } from "@/lib/i18n";

export interface BreadcrumbItem {
  label: string;
  labelHi?: string;
  href?: string;
}

export function Breadcrumbs({ items }: { items: BreadcrumbItem[] }) {
  const { locale } = useLocale();
  const isHi = locale === "hi";

  return (
    <nav aria-label="Breadcrumb" className="mb-6">
      <ol className="flex flex-wrap items-center gap-1.5 text-xs text-[var(--muted)]">
        <li>
          <Link href="/" className="transition-colors hover:text-[var(--text)]">
            {isHi ? hiContent.legal.homeBreadcrumb : "Home"}
          </Link>
        </li>
        {items.map((item, idx) => {
          const isLast = idx === items.length - 1;
          const displayLabel = isHi && item.labelHi ? item.labelHi : item.label;
          return (
            <li key={item.label} className="flex items-center gap-1.5">
              <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
              {item.href && !isLast ? (
                <Link
                  href={item.href}
                  className="transition-colors hover:text-[var(--text)]"
                >
                  {displayLabel}
                </Link>
              ) : (
                <span aria-current="page" className="font-medium text-[var(--text)]">
                  {displayLabel}
                </span>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
