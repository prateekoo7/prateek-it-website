import type { ServiceIconId } from "@/content/services";

interface ServiceIllustrationProps {
  id: ServiceIconId;
  className?: string;
}

export function ServiceIllustration({
  id,
  className = "h-14 w-14",
}: ServiceIllustrationProps) {
  if (id === "website") {
    return (
      <svg
        viewBox="0 0 64 64"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={className}
        aria-hidden="true"
      >
        <rect
          x="6"
          y="10"
          width="44"
          height="34"
          rx="5"
          stroke="var(--text)"
          strokeWidth="1.75"
        />
        <path d="M6 20 H50" stroke="var(--line)" strokeWidth="1.5" />
        <circle cx="12" cy="15" r="1.5" fill="var(--accent)" />
        <circle cx="17" cy="15" r="1.5" fill="var(--muted)" />
        <rect
          x="12"
          y="25"
          width="18"
          height="13"
          rx="2.5"
          fill="var(--accent-soft)"
          stroke="var(--accent)"
          strokeWidth="1.5"
        />
        <path
          d="M34 27 H44 M34 32 H42 M34 37 H39"
          stroke="var(--muted)"
          strokeWidth="1.75"
          strokeLinecap="round"
        />
        {/* Mobile inset */}
        <rect
          x="42"
          y="28"
          width="16"
          height="26"
          rx="3.5"
          fill="var(--surface)"
          stroke="var(--accent)"
          strokeWidth="1.75"
        />
        <path
          d="M47 49 H53"
          stroke="var(--accent)"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
      </svg>
    );
  }

  if (id === "mobile") {
    return (
      <svg
        viewBox="0 0 64 64"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={className}
        aria-hidden="true"
      >
        <rect
          x="18"
          y="6"
          width="28"
          height="52"
          rx="6"
          stroke="var(--text)"
          strokeWidth="1.75"
        />
        <path
          d="M28 11 H36"
          stroke="var(--muted)"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
        <rect
          x="23"
          y="17"
          width="18"
          height="13"
          rx="3"
          fill="var(--accent-soft)"
          stroke="var(--accent)"
          strokeWidth="1.5"
        />
        <rect
          x="23"
          y="34"
          width="18"
          height="7"
          rx="2"
          stroke="var(--line)"
          strokeWidth="1.5"
        />
        <rect
          x="23"
          y="44"
          width="18"
          height="7"
          rx="2"
          stroke="var(--line)"
          strokeWidth="1.5"
        />
        <circle cx="46" cy="14" r="5" fill="var(--accent)" />
        <path
          d="M44 14 L45.5 15.5 L48.5 12.5"
          stroke="var(--accent-fg)"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    );
  }

  if (id === "seo") {
    return (
      <svg
        viewBox="0 0 64 64"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={className}
        aria-hidden="true"
      >
        <rect
          x="8"
          y="10"
          width="38"
          height="42"
          rx="5"
          stroke="var(--text)"
          strokeWidth="1.75"
        />
        <path
          d="M15 20 H34 M15 27 H28 M15 34 H24"
          stroke="var(--muted)"
          strokeWidth="1.75"
          strokeLinecap="round"
        />
        <path
          d="M15 44 L22 39 L28 41 L37 33"
          stroke="var(--accent)"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle
          cx="42"
          cy="38"
          r="10"
          fill="var(--surface)"
          stroke="var(--accent)"
          strokeWidth="1.75"
        />
        <path
          d="M49 45 L56 52"
          stroke="var(--accent)"
          strokeWidth="2.25"
          strokeLinecap="round"
        />
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <rect
        x="8"
        y="12"
        width="36"
        height="28"
        rx="5"
        stroke="var(--text)"
        strokeWidth="1.75"
      />
      <path
        d="M15 28 L22 22 L28 25 L36 18"
        stroke="var(--accent)"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="36" cy="18" r="2.5" fill="var(--accent)" />
      {/* Target rings */}
      <circle
        cx="46"
        cy="42"
        r="11"
        fill="var(--surface)"
        stroke="var(--accent)"
        strokeWidth="1.75"
      />
      <circle
        cx="46"
        cy="42"
        r="5.5"
        fill="var(--accent-soft)"
        stroke="var(--accent)"
        strokeWidth="1.5"
      />
      <circle cx="46" cy="42" r="2" fill="var(--accent)" />
    </svg>
  );
}
