/**
 * Luxury architectural tech background layer for Hero & page headers.
 * Combines subtle precision grid, ambient radial orb, and animated SVG circuit signal traces.
 */
export function TechBackdrop() {
  return (
    <div
      className="pointer-events-none absolute inset-0 overflow-hidden"
      aria-hidden="true"
    >
      {/* Subtle precision grid */}
      <div className="bg-tech-grid absolute inset-0 opacity-70" />

      {/* Slow ambient radial light orbs */}
      <div className="tech-ambient-orb absolute -right-24 -top-24 h-[460px] w-[460px] rounded-full opacity-80 sm:h-[580px] sm:w-[580px]" />
      <div className="tech-ambient-orb absolute -bottom-32 -left-24 h-[380px] w-[380px] rounded-full opacity-50 [animation-delay:-7s]" />

      {/* Animated PCB / circuit traces with flowing signal pulses */}
      <svg
        viewBox="0 0 1200 520"
        fill="none"
        preserveAspectRatio="xMidYMid slice"
        className="absolute inset-0 h-full w-full opacity-60"
      >
        {/* Static faint circuit tracks */}
        <path
          d="M -20 110 H 180 L 230 160 H 460"
          stroke="var(--line)"
          strokeWidth="1"
        />
        <path
          d="M 1220 95 H 980 L 920 155 H 710"
          stroke="var(--line)"
          strokeWidth="1"
        />
        <path
          d="M -20 390 H 240 L 290 340 H 520"
          stroke="var(--line)"
          strokeWidth="1"
        />
        <path
          d="M 1220 420 H 940 L 890 370 H 680"
          stroke="var(--line)"
          strokeWidth="1"
        />

        {/* Animated glowing signal pulses traveling along tracks */}
        <path
          d="M -20 110 H 180 L 230 160 H 460"
          stroke="var(--page-accent)"
          strokeWidth="1.75"
          strokeLinecap="round"
          className="circuit-pulse-1"
        />
        <path
          d="M 1220 95 H 980 L 920 155 H 710"
          stroke="var(--secondary)"
          strokeWidth="1.75"
          strokeLinecap="round"
          className="circuit-pulse-2"
        />
        <path
          d="M 1220 420 H 940 L 890 370 H 680"
          stroke="var(--page-accent)"
          strokeWidth="1.75"
          strokeLinecap="round"
          className="circuit-pulse-3"
        />

        {/* Precision terminal node circles */}
        <circle cx="460" cy="160" r="3" fill="var(--page-accent)" opacity="0.55" />
        <circle cx="710" cy="155" r="3" fill="var(--secondary)" opacity="0.55" />
        <circle cx="520" cy="340" r="2.5" fill="var(--line)" />
        <circle cx="680" cy="370" r="3" fill="var(--page-accent)" opacity="0.55" />
      </svg>

      {/* Hairline precision scan beam */}
      <div className="tech-scan-line absolute inset-x-0 top-0 h-[1px] opacity-40" />

      {/* Subtle corner coordinate crosshairs */}
      <span className="absolute left-5 top-5 hidden font-mono text-xs text-[var(--muted)]/50 lg:block">
        +
      </span>
      <span className="absolute right-5 top-5 hidden font-mono text-xs text-[var(--muted)]/50 lg:block">
        +
      </span>
    </div>
  );
}
