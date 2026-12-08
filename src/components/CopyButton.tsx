"use client";

import { useState } from "react";
import { Check, Copy } from "lucide-react";

interface CopyButtonProps {
  value: string;
  label: string;
  className?: string;
  iconOnlyMobile?: boolean;
}

export function CopyButton({
  value,
  label,
  className = "inline-flex",
  iconOnlyMobile = false,
}: CopyButtonProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <span className={`shrink-0 items-center gap-1.5 ${className}`}>
      <button
        type="button"
        onClick={handleCopy}
        aria-label={copied ? `${label} copied` : `Copy ${label}`}
        title={`Copy ${label}`}
        className="btn-3d-chip inline-flex items-center gap-1 bg-[var(--surface)] px-2 py-1 font-mono text-[11px] font-medium text-[var(--muted)] hover:border-[var(--accent)] hover:text-[var(--text)] cursor-pointer"
      >
        {copied ? (
          <>
            <Check className="h-3 w-3 text-[var(--accent)]" aria-hidden="true" />
            <span
              className={`text-[var(--accent)] ${
                iconOnlyMobile ? "hidden sm:inline" : ""
              }`}
            >
              Copied
            </span>
          </>
        ) : (
          <>
            <Copy className="h-3 w-3" aria-hidden="true" />
            <span className={iconOnlyMobile ? "hidden sm:inline" : ""}>
              Copy
            </span>
          </>
        )}
      </button>
      <span className="sr-only" aria-live="polite">
        {copied ? `${label} copied to clipboard` : ""}
      </span>
    </span>
  );
}
