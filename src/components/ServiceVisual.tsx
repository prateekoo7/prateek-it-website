import Image from "next/image";
import { Check, MessageCircle, Search, ShieldCheck } from "lucide-react";
import type { ServiceIconId } from "@/content/services";

interface ServiceVisualProps {
  id: ServiceIconId;
  priority?: boolean;
}

/**
 * Photorealistic & real-UI preview panels for each of the 4 core services.
 * Sized cleanly so nothing clips on mobile cards or /services thumbnails.
 */
export function ServiceVisual({ id, priority = false }: ServiceVisualProps) {
  const heightClass = priority
    ? "h-[175px] sm:h-[210px]"
    : "h-[138px] sm:h-[154px]";

  if (id === "website") {
    return (
      <div
        className={`bg-dot-grid relative flex ${heightClass} w-full items-center justify-center overflow-hidden rounded-lg border border-[var(--line)] bg-[var(--bg)] p-2.5 sm:p-4`}
      >
        <div className="w-full max-w-[290px]">
          <div className="relative rounded-t-xl border-[4px] border-[#181C1B] bg-[#181C1B] shadow-[var(--shadow-md)]">
            <div
              className="mx-auto mb-0.5 h-1 w-1 rounded-full bg-[#3A4441]"
              aria-hidden="true"
            />
            <div className="relative h-[84px] w-full overflow-hidden rounded-sm bg-white sm:h-[100px]">
              <Image
                src="/showcase/hotel-website.webp"
                alt="Laptop screen displaying a modern hotel and hospitality website"
                fill
                priority={priority}
                loading={priority ? undefined : "lazy"}
                sizes="(max-width: 768px) 90vw, 320px"
                className="object-cover object-top"
              />
            </div>
          </div>
          <div className="relative mx-auto h-2 w-[106%] -translate-x-[2.8%] rounded-b-lg border border-[#B8C2BE] bg-gradient-to-b from-[#DCE2DF] to-[#BFC8C4] shadow-sm dark:border-[#2E3C37] dark:from-[#3A4A44] dark:to-[#24302C]">
            <div className="mx-auto h-0.5 w-10 rounded-b bg-[#9FA9A5] dark:bg-[#19221F]" />
          </div>
        </div>
      </div>
    );
  }

  if (id === "mobile") {
    return (
      <div
        className={`relative ${heightClass} w-full overflow-hidden rounded-lg border border-[var(--line)] bg-[#0A1311]`}
      >
        <Image
          src="/showcase/mobile-app.webp"
          alt="Three smartphones displaying live Android and iOS customer mobile app screens"
          fill
          priority={priority}
          loading={priority ? undefined : "lazy"}
          sizes="(max-width: 768px) 100vw, 420px"
          className="object-cover object-center"
        />
      </div>
    );
  }

  if (id === "seo") {
    return (
      <div
        className={`bg-dot-grid relative flex ${heightClass} w-full flex-col justify-center overflow-hidden rounded-lg border border-[var(--line)] bg-[var(--bg)] p-2 sm:p-3`}
      >
        {/* Realistic Google-style search bar */}
        <div className="mx-auto flex w-full max-w-[380px] items-center gap-1.5 rounded-full border border-[var(--line)] bg-[var(--surface)] px-3 py-1 shadow-[var(--shadow-sm)]">
          <Search
            className="h-3 w-3 shrink-0 text-[var(--accent)]"
            aria-hidden="true"
          />
          <span className="truncate text-[10px] font-medium text-[var(--text)] sm:text-xs">
            best service provider near me
          </span>
          <span className="ml-auto rounded bg-[var(--accent-soft)] px-1.5 py-0.5 font-mono text-[8px] font-semibold text-[var(--accent-soft-text)]">
            Search
          </span>
        </div>

        {/* Search result + visibility trend card */}
        <div className="mx-auto mt-2 grid w-full max-w-[380px] grid-cols-12 items-stretch gap-2">
          <div className="col-span-8 flex flex-col justify-between rounded-lg border border-[var(--line)] bg-[var(--surface)] p-2.5 shadow-[var(--shadow-sm)]">
            <div>
              <div className="flex items-center gap-1.5">
                <span className="flex h-3.5 w-3.5 shrink-0 items-center justify-center rounded-full bg-[var(--accent)] text-[8px] font-bold text-[var(--accent-fg)]">
                  B
                </span>
                <span className="truncate font-mono text-[8px] text-[var(--muted)] sm:text-[9px]">
                  https://yourbusiness.in
                </span>
              </div>
              <p className="mt-1 truncate text-[11px] font-bold text-[var(--secondary)] sm:text-xs">
                Your Business — Official Site
              </p>
              <p className="mt-0.5 line-clamp-2 text-[9px] leading-tight text-[var(--muted)] sm:text-[10px]">
                Fast mobile website, verified Google listing, and direct
                WhatsApp support.
              </p>
            </div>
            <div className="mt-1.5 flex flex-wrap gap-1">
              <span className="rounded bg-[var(--bg)] px-1.5 py-0.5 font-mono text-[8px] text-[var(--text)]">
                Services
              </span>
              <span className="rounded bg-[var(--bg)] px-1.5 py-0.5 font-mono text-[8px] text-[var(--text)]">
                Book Visit
              </span>
            </div>
          </div>

          <div className="col-span-4 flex flex-col justify-between rounded-lg border border-[var(--accent)]/40 bg-[var(--surface)] p-2 shadow-[var(--shadow-sm)]">
            <div className="flex items-center gap-1 text-[8px] font-semibold text-[var(--accent)] sm:text-[9px]">
              <ShieldCheck className="h-3 w-3 shrink-0" aria-hidden="true" />
              <span>Indexed</span>
            </div>
            <svg
              viewBox="0 0 90 40"
              fill="none"
              className="my-1 h-7 w-full sm:h-8"
              aria-hidden="true"
            >
              <path
                d="M4 34 C20 31, 30 23, 45 22 C58 21, 70 10, 86 6"
                stroke="var(--accent)"
                strokeWidth="2.5"
                strokeLinecap="round"
              />
              <circle cx="86" cy="6" r="3" fill="var(--accent)" />
            </svg>
            <p className="font-mono text-[8px] leading-none text-[var(--muted)]">
              Vitals: Good
            </p>
          </div>
        </div>
      </div>
    );
  }

  // id === "marketing"
  return (
    <div
      className={`bg-dot-grid relative flex ${heightClass} w-full items-center justify-center overflow-hidden rounded-lg border border-[var(--line)] bg-[var(--bg)] p-2 sm:p-3`}
    >
      <div className="grid w-full max-w-[360px] grid-cols-12 items-center gap-2">
        {/* Realistic Sponsored Ad Preview Card */}
        <div className="col-span-7 overflow-hidden rounded-lg border border-[var(--line)] bg-[var(--surface)] shadow-[var(--shadow-sm)]">
          <div className="flex items-center justify-between border-b border-[var(--line)] px-2 py-1">
            <div className="flex items-center gap-1.5">
              <span className="h-3 w-3 rounded-full bg-[var(--accent)]" />
              <span className="text-[9px] font-bold text-[var(--text)] sm:text-[10px]">
                Your Brand
              </span>
            </div>
            <span className="font-mono text-[7px] uppercase text-[var(--muted)] sm:text-[8px]">
              Sponsored
            </span>
          </div>
          <div className="relative h-[60px] w-full bg-[var(--bg)] sm:h-[72px]">
            <Image
              src="/showcase/ecommerce-store.webp"
              alt="Ad creative preview showing online storefront products"
              fill
              priority={priority}
              loading={priority ? undefined : "lazy"}
              sizes="(max-width: 768px) 60vw, 240px"
              className="object-cover object-top"
            />
          </div>
          <div className="flex items-center justify-between gap-1.5 px-2 py-1.5">
            <span className="truncate text-[9px] font-semibold text-[var(--text)] sm:text-[10px]">
              Direct Enquiries
            </span>
            <span className="inline-flex shrink-0 items-center gap-1 rounded bg-[var(--accent)] px-1.5 py-0.5 text-[8px] font-semibold text-[var(--accent-fg)]">
              <MessageCircle className="h-2.5 w-2.5" aria-hidden="true" />
              <span>Chat</span>
            </span>
          </div>
        </div>

        {/* Campaign Tracking & Targeting Stack */}
        <div className="col-span-5 space-y-1.5">
          <div className="rounded-lg border border-[var(--line)] bg-[var(--surface)] p-2 shadow-[var(--shadow-sm)]">
            <span className="block font-mono text-[7px] font-semibold uppercase tracking-wider text-[var(--warm)] sm:text-[8px]">
              Google &amp; Meta Ads
            </span>
            <p className="mt-0.5 text-[9px] font-bold leading-tight text-[var(--text)] sm:text-[10px]">
              Own Ad Account
            </p>
          </div>

          <div className="rounded-lg border border-[var(--line)] bg-[var(--surface)] p-2 shadow-[var(--shadow-sm)]">
            <p className="font-mono text-[7px] font-semibold uppercase tracking-wider text-[var(--muted)] sm:text-[8px]">
              Lead Tracking
            </p>
            <ul className="mt-1 space-y-0.5 text-[8px] font-medium text-[var(--text)] sm:text-[9px]">
              <li className="flex items-center gap-1">
                <Check
                  className="h-2.5 w-2.5 shrink-0 text-[var(--accent)]"
                  aria-hidden="true"
                />
                <span>WhatsApp Clicks</span>
              </li>
              <li className="flex items-center gap-1">
                <Check
                  className="h-2.5 w-2.5 shrink-0 text-[var(--accent)]"
                  aria-hidden="true"
                />
                <span>Call &amp; Forms</span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
