interface BrandMarkProps {
  className?: string;
}

/**
 * Custom engineered geometric monogram for Prateek.
 * Uses CSS theme tokens so it stays crisp in both light and dark modes.
 */
export function BrandMark({ className = "h-9 w-9" }: BrandMarkProps) {
  return (
    <svg
      viewBox="0 0 40 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <rect
        x="1"
        y="1"
        width="38"
        height="38"
        rx="10"
        fill="var(--accent)"
      />
      {/* Subtle geometric grid corner accent */}
      <path
        d="M9 12 H15 M12 9 V15"
        stroke="var(--accent-fg)"
        strokeWidth="1.5"
        strokeLinecap="round"
        opacity="0.35"
      />
      {/* Precision geometric P + bracket mark */}
      <path
        d="M14 29 V12 H22.5 C26.2 12 28.5 14.2 28.5 17.5 C28.5 20.8 26.2 23 22.5 23 H17.5"
        stroke="var(--accent-fg)"
        strokeWidth="2.75"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="26.5" cy="27.5" r="2.25" fill="var(--accent-fg)" />
    </svg>
  );
}
