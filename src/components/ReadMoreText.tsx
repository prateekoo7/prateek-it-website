"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { useLocale } from "@/lib/i18n";

interface ReadMoreTextProps {
  text: string;
  lines?: 2 | 3;
  minChars?: number;
  className?: string;
}

/**
 * Displays a concise 2-3 line preview while keeping the full paragraph in the DOM.
 */
export function ReadMoreText({
  text,
  lines = 2,
  minChars = 90,
  className = "text-sm leading-relaxed text-[var(--muted)]",
}: ReadMoreTextProps) {
  const [expanded, setExpanded] = useState(false);
  const { locale } = useLocale();
  const isHi = locale === "hi";
  const needsToggle = text.length > minChars;
  const clampClass = lines === 3 ? "line-clamp-3" : "line-clamp-2";

  return (
    <div>
      <p className={`${className} ${needsToggle && !expanded ? clampClass : ""}`}>
        {text}
      </p>
      {needsToggle && (
        <button
          type="button"
          onClick={() => setExpanded((prev) => !prev)}
          aria-expanded={expanded}
          className="mt-1 inline-flex items-center gap-1 font-mono text-[11px] font-semibold text-[var(--accent)] hover:underline cursor-pointer"
        >
          <span>
            {expanded
              ? isHi
                ? "कम दिखाएं"
                : "Show less"
              : isHi
                ? "और पढ़ें"
                : "Read more"}
          </span>
          <ChevronDown
            className={`h-3 w-3 transition-transform duration-150 ${
              expanded ? "rotate-180" : ""
            }`}
            aria-hidden="true"
          />
        </button>
      )}
    </div>
  );
}
