"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import type { FaqItem } from "@/content/faq";

interface FaqAccordionProps {
  items: FaqItem[];
  defaultOpenFirst?: boolean;
}

export function FaqAccordion({
  items,
  defaultOpenFirst = false,
}: FaqAccordionProps) {
  const [openId, setOpenId] = useState<string | null>(
    defaultOpenFirst ? (items[0]?.id ?? null) : null
  );

  return (
    <div className="divide-y divide-[var(--line)] rounded-xl border border-[var(--line)] bg-[var(--surface)]">
      {items.map((item) => {
        const isOpen = openId === item.id;
        const panelId = `faq-panel-${item.id}`;
        const buttonId = `faq-btn-${item.id}`;

        return (
          <div key={item.id} className="px-4 py-3 sm:px-5 sm:py-3.5">
            <h3>
              <button
                id={buttonId}
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => setOpenId(isOpen ? null : item.id)}
                className="flex w-full items-start justify-between gap-3 rounded-md py-0.5 text-left text-sm font-semibold text-[var(--text)] transition-all hover:text-[var(--accent)] active:translate-y-[1px] sm:text-base cursor-pointer"
              >
                <span>{item.question}</span>
                <ChevronDown
                  className={`mt-0.5 h-4 w-4 shrink-0 text-[var(--muted)] transition-transform duration-150 sm:h-5 sm:w-5 ${
                    isOpen ? "rotate-180 text-[var(--accent)]" : ""
                  }`}
                  aria-hidden="true"
                />
              </button>
            </h3>
            <div
              id={panelId}
              role="region"
              aria-labelledby={buttonId}
              aria-hidden={!isOpen}
              className={
                isOpen
                  ? "panel-swap mt-2 pr-5 text-sm leading-relaxed text-[var(--muted)]"
                  : "hidden"
              }
            >
              {item.answer}
            </div>
          </div>
        );
      })}
    </div>
  );
}
