"use client";

import { useEffect, useState } from "react";
import { ArrowUp } from "lucide-react";
import { useLocale } from "@/lib/i18n";

/**
 * Floating "Back to top" button placed cleanly above the mobile sticky action bar.
 */
export function BackToTop() {
  const [visible, setVisible] = useState(false);
  const { locale } = useLocale();
  const isHi = locale === "hi";

  useEffect(() => {
    const onScroll = () => {
      setVisible(window.scrollY > 360);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <button
      type="button"
      onClick={scrollToTop}
      aria-label={isHi ? "ऊपर जाएं" : "Back to top"}
      className={`btn-secondary fixed bottom-[5.25rem] right-4 z-40 h-10 px-3 text-xs font-semibold shadow-[var(--shadow-md)] transition-all duration-200 md:bottom-[5.25rem] md:right-6 cursor-pointer ${
        visible
          ? "translate-y-0 opacity-100"
          : "pointer-events-none translate-y-3 opacity-0"
      }`}
    >
      <ArrowUp className="h-3.5 w-3.5 text-[var(--accent)]" aria-hidden="true" />
      <span className="hidden sm:inline">{isHi ? "ऊपर" : "Top"}</span>
    </button>
  );
}
