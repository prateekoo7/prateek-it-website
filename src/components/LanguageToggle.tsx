"use client";

import { Languages } from "lucide-react";
import { useLocale } from "@/lib/i18n";

export function LanguageToggle() {
  const { locale, setLocale } = useLocale();
  const isHindi = locale === "hi";

  return (
    <div
      role="group"
      aria-label="Language selector"
      className="inline-flex h-9 items-center rounded-[0.65rem] border border-[var(--line)] bg-[var(--surface)] p-0.5 shadow-[0_2px_0_var(--line-depth)]"
    >
      <span className="hidden pl-2 pr-1 text-[var(--muted)] sm:inline-flex" aria-hidden="true">
        <Languages className="h-3.5 w-3.5" />
      </span>
      <button
        type="button"
        onClick={() => setLocale("en")}
        aria-pressed={!isHindi}
        className={`h-7 rounded-md px-2 font-mono text-[11px] font-bold transition-all cursor-pointer ${
          !isHindi
            ? "bg-[var(--accent)] text-[var(--accent-fg)] shadow-xs"
            : "text-[var(--muted)] hover:text-[var(--text)]"
        }`}
      >
        EN
      </button>
      <button
        type="button"
        onClick={() => setLocale("hi")}
        aria-pressed={isHindi}
        className={`h-7 rounded-md px-2 text-[11px] font-bold transition-all cursor-pointer ${
          isHindi
            ? "bg-[var(--accent)] text-[var(--accent-fg)] shadow-xs"
            : "text-[var(--muted)] hover:text-[var(--text)]"
        }`}
      >
        हिन्दी
      </button>
    </div>
  );
}
