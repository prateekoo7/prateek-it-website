"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  ChevronDown,
  Clock,
  Mail,
  MessageCircle,
  Phone,
} from "lucide-react";
import { buildWhatsAppUrl, siteConfig } from "@/content/site";
import { hiContent } from "@/content/hi";
import { useLocale } from "@/lib/i18n";
import { CopyButton } from "./CopyButton";
import { ContactForm } from "./ContactForm";

export function ContactSection({
  headingLevel = "h2",
  defaultService = "Website development",
  collapsibleForm = false,
}: {
  headingLevel?: "h1" | "h2";
  defaultService?: string;
  collapsibleForm?: boolean;
}) {
  const Heading = headingLevel;
  const { locale } = useLocale();
  const isHi = locale === "hi";
  const hi = hiContent.contact;
  const [formOpen, setFormOpen] = useState(!collapsibleForm);

  if (collapsibleForm) {
    return (
      <div className="space-y-4">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-2xl">
            <span className="inline-block rounded-md bg-[var(--accent-soft)] px-2.5 py-0.5 font-mono text-xs font-semibold uppercase tracking-wider text-[var(--accent-soft-text)]">
              {isHi ? hi.eyebrow : "Direct Contact"}
            </span>
            <Heading className="mt-2 text-2xl font-bold tracking-tight text-[var(--text)] sm:text-3xl">
              {isHi ? hi.title : "Start a straightforward conversation"}
            </Heading>
            <p className="mt-1.5 text-sm leading-relaxed text-[var(--muted)]">
              {isHi
                ? hi.subtitlePrefix
                : "Share what your business does and which features you need. Speak comfortably in "}
              <strong className="font-semibold text-[var(--text)]">
                {isHi ? hi.subtitleLangs : "Hindi, Hinglish or English"}
              </strong>
              {isHi ? hi.subtitleSuffix : "."}
            </p>
          </div>
          <Link
            href="/contact"
            className="btn-secondary h-9 shrink-0 self-start whitespace-nowrap px-3.5 text-xs sm:self-auto"
          >
            <span>{isHi ? "पूरा संपर्क पेज" : "Contact page"}</span>
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </div>

        {/* Compact 3-column contact strip on desktop, 2-col tablet, 1-col mobile */}
        <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-3">
          <a
            href={buildWhatsAppUrl(siteConfig.whatsappMessages.general)}
            target="_blank"
            rel="noopener noreferrer"
            className="card-interactive flex items-center justify-between gap-3 p-3.5"
          >
            <div className="flex min-w-0 items-center gap-3">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[var(--accent)] text-[var(--accent-fg)]">
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
              </span>
              <div className="min-w-0">
                <p className="text-sm font-bold text-[var(--text)]">
                  {isHi ? hi.whatsappTitle : "Message on WhatsApp"}
                </p>
                <p className="truncate text-xs text-[var(--muted)]">
                  {isHi
                    ? hi.whatsappSub
                    : "Fastest for quick feature discussions"}
                </p>
              </div>
            </div>
            <span className="shrink-0 font-mono text-xs font-semibold text-[var(--accent)]">
              {isHi ? hi.whatsappBadge : "Chat"}
            </span>
          </a>

          <div className="rounded-xl border border-[var(--line)] bg-[var(--surface)] p-3.5">
            <div className="flex items-center justify-between gap-2">
              <a
                href={siteConfig.phoneHref}
                className="flex min-w-0 flex-1 items-center gap-3 group"
              >
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[var(--accent-soft)] text-[var(--accent)]">
                  <Phone className="h-4 w-4" aria-hidden="true" />
                </span>
                <div className="min-w-0">
                  <p className="truncate text-sm font-bold text-[var(--text)] group-hover:text-[var(--accent)]">
                    {siteConfig.phone}
                  </p>
                  <p className="truncate text-xs text-[var(--muted)]">
                    {isHi ? hi.callSub : "Direct phone conversation"}
                  </p>
                </div>
              </a>
              <CopyButton
                value={siteConfig.phone}
                label="phone number"
                className="hidden sm:inline-flex"
              />
            </div>
          </div>

          <div className="rounded-xl border border-[var(--line)] bg-[var(--surface)] p-3.5 md:col-span-2 lg:col-span-1">
            <div className="flex items-center justify-between gap-2">
              <a
                href={siteConfig.emailHref}
                className="flex min-w-0 flex-1 items-center gap-3 group"
              >
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[var(--accent-soft)] text-[var(--accent)]">
                  <Mail className="h-4 w-4" aria-hidden="true" />
                </span>
                <div className="min-w-0">
                  <p className="truncate text-sm font-bold text-[var(--text)] group-hover:text-[var(--accent)]">
                    {siteConfig.email}
                  </p>
                  <p className="truncate text-xs text-[var(--muted)]">
                    {isHi ? hi.emailSub : "Documents & requirements"}
                  </p>
                </div>
              </a>
              <CopyButton
                value={siteConfig.email}
                label="email address"
                className="hidden sm:inline-flex"
              />
            </div>
          </div>
        </div>

        {/* Hours + Accordion toggle for quick enquiry form */}
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[var(--line)] bg-[var(--surface)] px-4 py-3 text-xs text-[var(--muted)]">
          <p className="flex items-center gap-2">
            <Clock
              className="h-4 w-4 shrink-0 text-[var(--accent)]"
              aria-hidden="true"
            />
            <span>
              {isHi ? hiContent.brand.workingHours : siteConfig.workingHours}
            </span>
          </p>
          <button
            type="button"
            aria-expanded={formOpen}
            aria-controls="home-quick-enquiry-form"
            onClick={() => setFormOpen((prev) => !prev)}
            className="btn-3d-chip inline-flex items-center gap-1.5 bg-[var(--bg)] px-3 py-1.5 font-mono text-xs font-semibold text-[var(--accent)] cursor-pointer"
          >
            <span>
              {formOpen
                ? isHi
                  ? "फॉर्म बंद करें"
                  : "Hide Enquiry Form"
                : isHi
                  ? "यहीं मैसेज फॉर्म खोलें"
                  : "Open Quick Enquiry Form"}
            </span>
            <ChevronDown
              className={`h-3.5 w-3.5 transition-transform duration-150 ${
                formOpen ? "rotate-180" : ""
              }`}
              aria-hidden="true"
            />
          </button>
        </div>

        <div
          id="home-quick-enquiry-form"
          aria-hidden={!formOpen}
          className={formOpen ? "panel-swap" : "hidden"}
        >
          <ContactForm defaultService={defaultService} />
        </div>
      </div>
    );
  }

  return (
    <div className="grid gap-6 lg:grid-cols-12 lg:items-stretch">
      <div className="space-y-4 lg:col-span-5">
        <div>
          <span className="inline-block rounded-md bg-[var(--accent-soft)] px-2.5 py-1 font-mono text-xs font-semibold uppercase tracking-wider text-[var(--accent-soft-text)]">
            {isHi ? hi.eyebrow : "Direct Contact"}
          </span>
          <Heading className="mt-2.5 text-2xl font-bold tracking-tight text-[var(--text)] sm:text-3xl">
            {isHi ? hi.title : "Start a straightforward conversation"}
          </Heading>
          <p className="mt-2 text-sm leading-relaxed text-[var(--muted)] sm:text-base">
            {isHi
              ? hi.subtitlePrefix
              : "Share what your business does and which features you need. You can speak or message comfortably in "}
            <strong className="font-semibold text-[var(--text)]">
              {isHi ? hi.subtitleLangs : "Hindi, Hinglish or English"}
            </strong>
            {isHi ? hi.subtitleSuffix : "."}
          </p>
        </div>

        <div className="space-y-3">
          {/* WhatsApp */}
          <a
            href={buildWhatsAppUrl(siteConfig.whatsappMessages.general)}
            target="_blank"
            rel="noopener noreferrer"
            className="card-interactive flex items-center justify-between gap-4 p-4"
          >
            <div className="flex items-center gap-3.5">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[var(--accent)] text-[var(--accent-fg)]">
                <MessageCircle className="h-5 w-5" aria-hidden="true" />
              </span>
              <div>
                <p className="text-sm font-bold text-[var(--text)]">
                  {isHi ? hi.whatsappTitle : "Message on WhatsApp"}
                </p>
                <p className="text-xs text-[var(--muted)]">
                  {isHi
                    ? hi.whatsappSub
                    : "Fastest for quick questions and feature discussions"}
                </p>
              </div>
            </div>
            <span className="font-mono text-xs font-semibold text-[var(--accent)]">
              {isHi ? hi.whatsappBadge : "Chat"}
            </span>
          </a>

          {/* Phone */}
          <div className="rounded-xl border border-[var(--line)] bg-[var(--surface)] p-4">
            <div className="flex items-center justify-between gap-3">
              <a
                href={siteConfig.phoneHref}
                className="flex min-w-0 flex-1 items-center gap-3.5 group"
              >
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[var(--accent-soft)] text-[var(--accent)]">
                  <Phone className="h-5 w-5" aria-hidden="true" />
                </span>
                <div className="min-w-0">
                  <p className="text-sm font-bold text-[var(--text)] group-hover:text-[var(--accent)]">
                    {isHi ? `${hi.callPrefix} ${siteConfig.phone}` : `Call ${siteConfig.phone}`}
                  </p>
                  <p className="text-xs text-[var(--muted)]">
                    {isHi ? hi.callSub : "Direct phone conversation"}
                  </p>
                </div>
              </a>
              <CopyButton
                value={siteConfig.phone}
                label="phone number"
                className="hidden sm:inline-flex"
              />
            </div>
          </div>

          {/* Email */}
          <div className="rounded-xl border border-[var(--line)] bg-[var(--surface)] p-4">
            <div className="flex items-center justify-between gap-3">
              <a
                href={siteConfig.emailHref}
                className="flex min-w-0 flex-1 items-center gap-3.5 group"
              >
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[var(--accent-soft)] text-[var(--accent)]">
                  <Mail className="h-5 w-5" aria-hidden="true" />
                </span>
                <div className="min-w-0">
                  <p className="truncate text-sm font-bold text-[var(--text)] group-hover:text-[var(--accent)]">
                    {siteConfig.email}
                  </p>
                  <p className="text-xs text-[var(--muted)]">
                    {isHi
                      ? hi.emailSub
                      : "Share documents or detailed requirements"}
                  </p>
                </div>
              </a>
              <CopyButton
                value={siteConfig.email}
                label="email address"
                className="hidden sm:inline-flex"
              />
            </div>
          </div>
        </div>

        <div className="rounded-xl border border-[var(--line)] bg-[var(--surface)] p-3.5 text-xs text-[var(--muted)]">
          <p className="flex items-center gap-2">
            <Clock
              className="h-4 w-4 shrink-0 text-[var(--accent)]"
              aria-hidden="true"
            />
            <span>
              {isHi ? hiContent.brand.workingHours : siteConfig.workingHours}
            </span>
          </p>
        </div>
      </div>

      <div className="flex flex-col lg:col-span-7">
        <ContactForm defaultService={defaultService} />
      </div>
    </div>
  );
}
