"use client";

import { useState } from "react";
import { CheckCircle2, Mail, MessageCircle, Send } from "lucide-react";
import { buildWhatsAppUrl, siteConfig } from "@/content/site";
import { hiContent } from "@/content/hi";
import { useLocale } from "@/lib/i18n";
import { validateContactInput } from "@/lib/contact-validation";

type FormErrors = Partial<
  Record<
    "name" | "contact" | "service" | "preferredMethod" | "message" | "form",
    string
  >
>;

const serviceOptions = [
  "Website development",
  "Mobile app development",
  "SEO (Local / Growth)",
  "Digital marketing (Ads / Social)",
  "Not sure yet",
];

const preferredMethods = ["WhatsApp", "Phone call", "Email"] as const;

export function ContactForm({
  defaultService = "Website development",
}: {
  defaultService?: string;
}) {
  const [name, setName] = useState("");
  const [contact, setContact] = useState("");
  const [service, setService] = useState(defaultService);
  const [preferredMethod, setPreferredMethod] =
    useState<(typeof preferredMethods)[number]>("WhatsApp");
  const [message, setMessage] = useState("");
  const [honeypot, setHoneypot] = useState("");
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState<{
    whatsappUrl: string;
    mailtoUrl: string;
    note: string;
  } | null>(null);

  const { locale } = useLocale();
  const isHi = locale === "hi";
  const f = hiContent.contact.form;

  const validate = (): FormErrors => {
    return validateContactInput(
      { name, contact, message },
      isHi
        ? {
            nameShort: f.errors.nameShort,
            nameLong: f.errors.nameLong,
            contactInvalid: f.errors.contactShort,
            contactLong: f.errors.contactLong,
            messageShort: f.errors.messageShort,
            messageLong: f.errors.messageLong,
          }
        : undefined
    );
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitted(null);

    const clientErrors = validate();
    if (Object.keys(clientErrors).length > 0) {
      setErrors(clientErrors);
      return;
    }

    setErrors({});
    setSubmitting(true);

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: name.trim(),
          contact: contact.trim(),
          service,
          preferredMethod,
          message: message.trim(),
          website_url: honeypot,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        setErrors(
          data.errors || {
            form:
              data.error ||
              "Could not submit form. Please use WhatsApp or call.",
          }
        );
        return;
      }

      let netlifySaved = false;
      if (honeypot.trim() === "") {
        try {
          const formBody = new URLSearchParams({
            "form-name": "contact",
            name: name.trim(),
            contact: contact.trim(),
            service,
            preferredMethod,
            message: message.trim(),
            website_url: "",
          }).toString();

          const netlifyRes = await fetch("/__forms.html", {
            method: "POST",
            headers: { "Content-Type": "application/x-www-form-urlencoded" },
            body: formBody,
          });
          if (netlifyRes.ok) {
            netlifySaved = true;
          }
        } catch {
          // Ignore if not hosted on Netlify Forms edge
        }
      }

      const fallbackWhatsApp = buildWhatsAppUrl(
        `Hello Prateek, my name is ${name.trim()}. Service: ${service}. Preferred contact: ${preferredMethod} (${contact.trim()}). Details: ${message.trim()}`
      );
      const fallbackMailto = `mailto:${siteConfig.email}?subject=${encodeURIComponent(
        `Project enquiry: ${service} (${name.trim()})`
      )}&body=${encodeURIComponent(
        `Name: ${name.trim()}\nContact: ${contact.trim()}\nPreferred method: ${preferredMethod}\nService: ${service}\n\n${message.trim()}`
      )}`;

      const delivered = data.mode === "forwarded" || netlifySaved;

      setSubmitted({
        whatsappUrl: data.whatsappUrl || fallbackWhatsApp,
        mailtoUrl: data.mailtoUrl || fallbackMailto,
        note: delivered
          ? isHi
            ? f.successForwarded
            : "Your enquiry has been sent. I usually reply within a few working hours."
          : isHi
            ? f.successLocal
            : "Your enquiry details were validated. For the fastest reply, you can also send this summary directly via WhatsApp or Email below.",
      });
      setName("");
      setContact("");
      setMessage("");
    } catch {
      setErrors({
        form: isHi
          ? f.errors.network
          : "Network error while sending the form. Please message on WhatsApp or call directly.",
      });
    } finally {
      setSubmitting(false);
    }
  };

  if (submitted) {
    return (
      <div
        className="flex-1 rounded-xl border border-[var(--accent)] bg-[var(--surface)] p-6"
        role="status"
        aria-live="polite"
      >
        <div className="flex items-start gap-3">
          <CheckCircle2
            className="mt-0.5 h-5 w-5 shrink-0 text-[var(--accent)]"
            aria-hidden="true"
          />
          <div>
            <h3 className="text-lg font-bold text-[var(--text)]">
              {isHi ? f.successTitle : "Enquiry received"}
            </h3>
            <p className="mt-1.5 text-sm leading-relaxed text-[var(--muted)]">
              {submitted.note}
            </p>
            <div className="mt-5 flex flex-wrap gap-3">
              <a
                href={submitted.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary h-10 px-4 text-sm"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>{isHi ? f.sendWhatsapp : "Send on WhatsApp"}</span>
              </a>
              <a
                href={submitted.mailtoUrl}
                className="btn-secondary h-10 px-4 text-sm"
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
                <span>{isHi ? f.openEmail : "Open in Email app"}</span>
              </a>
              <button
                type="button"
                onClick={() => setSubmitted(null)}
                className="btn-ghost h-10 px-3 text-sm cursor-pointer"
              >
                {isHi ? f.sendAnother : "Send another message"}
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="flex flex-1 flex-col justify-between rounded-xl border border-[var(--line)] bg-[var(--surface)] p-6 shadow-[var(--shadow-sm)]"
    >
      <div className="flex flex-1 flex-col space-y-4">
        <div className="sr-only" aria-hidden="true">
          <label htmlFor="website_url">
            {isHi ? f.honeypotLabel : "Leave this field empty"}
          </label>
          <input
            id="website_url"
            name="website_url"
            type="text"
            tabIndex={-1}
            autoComplete="off"
            value={honeypot}
            onChange={(e) => setHoneypot(e.target.value)}
          />
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label
              htmlFor="contact-name"
              className="block text-sm font-semibold text-[var(--text)]"
            >
              {isHi ? f.nameLabel : "Your name"}
            </label>
            <input
              id="contact-name"
              name="name"
              type="text"
              required
              maxLength={80}
              value={name}
              onChange={(e) => setName(e.target.value)}
              aria-invalid={Boolean(errors.name)}
              aria-describedby={errors.name ? "err-name" : undefined}
              placeholder={isHi ? f.namePlaceholder : "e.g. Rajesh Tiwari"}
              className="mt-1.5 h-10 w-full rounded-lg border border-[var(--line)] bg-[var(--bg)] px-3 text-sm text-[var(--text)] placeholder:text-[var(--muted)]/70"
            />
            {errors.name && (
              <p
                id="err-name"
                className="mt-1 text-xs font-medium text-red-600 dark:text-red-400"
              >
                {errors.name}
              </p>
            )}
          </div>

          <div>
            <label
              htmlFor="contact-detail"
              className="block text-sm font-semibold text-[var(--text)]"
            >
              {isHi ? f.contactLabel : "Phone or email"}
            </label>
            <input
              id="contact-detail"
              name="contact"
              type="text"
              required
              maxLength={120}
              value={contact}
              onChange={(e) => setContact(e.target.value)}
              aria-invalid={Boolean(errors.contact)}
              aria-describedby={errors.contact ? "err-contact" : undefined}
              placeholder={
                isHi ? f.contactPlaceholder : "+91 98... or name@business.in"
              }
              className="mt-1.5 h-10 w-full rounded-lg border border-[var(--line)] bg-[var(--bg)] px-3 text-sm text-[var(--text)] placeholder:text-[var(--muted)]/70"
            />
            {errors.contact && (
              <p
                id="err-contact"
                className="mt-1 text-xs font-medium text-red-600 dark:text-red-400"
              >
                {errors.contact}
              </p>
            )}
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label
              htmlFor="contact-service"
              className="block text-sm font-semibold text-[var(--text)]"
            >
              {isHi ? f.serviceLabel : "Service needed"}
            </label>
            <select
              id="contact-service"
              name="service"
              value={service}
              onChange={(e) => setService(e.target.value)}
              className="mt-1.5 h-10 w-full rounded-lg border border-[var(--line)] bg-[var(--bg)] px-3 text-sm text-[var(--text)]"
            >
              {serviceOptions.map((opt) => {
                const hiOpt = f.services.find((s) => s.value === opt);
                return (
                  <option key={opt} value={opt}>
                    {isHi && hiOpt ? hiOpt.label : opt}
                  </option>
                );
              })}
            </select>
          </div>

          <div>
            <span className="block text-sm font-semibold text-[var(--text)]">
              {isHi ? f.replyLabel : "Preferred reply method"}
            </span>
            <div className="mt-1.5 grid grid-cols-3 gap-2">
              {preferredMethods.map((method) => {
                const active = preferredMethod === method;
                const hiMethod = f.methods.find((m) => m.value === method);
                return (
                  <button
                    key={method}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setPreferredMethod(method)}
                    className={`btn-3d-chip h-10 px-2 text-xs font-semibold cursor-pointer ${
                      active
                        ? "border-[var(--accent)] bg-[var(--accent-soft)] text-[var(--accent-soft-text)]"
                        : "bg-[var(--bg)] text-[var(--text)] hover:border-[var(--accent)]"
                    }`}
                  >
                    {isHi && hiMethod ? hiMethod.label : method}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        <div className="flex flex-1 flex-col">
          <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
            <label
              htmlFor="contact-message"
              className="block text-sm font-semibold text-[var(--text)]"
            >
              {isHi
                ? f.messageLabel
                : "Tell me about your business or project"}
            </label>
            <span className="shrink-0 font-mono text-[11px] tabular-nums text-[var(--muted)]">
              {message.length}/1200
            </span>
          </div>
          <textarea
            id="contact-message"
            name="message"
            rows={5}
            required
            maxLength={1200}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            aria-invalid={Boolean(errors.message)}
            aria-describedby={errors.message ? "err-message" : undefined}
            placeholder={
              isHi
                ? f.messagePlaceholder
                : "Example: I run a clinic and need a 5-page business website with appointment enquiry on WhatsApp."
            }
            className="mt-1.5 min-h-[120px] w-full flex-1 rounded-lg border border-[var(--line)] bg-[var(--bg)] p-3 text-sm text-[var(--text)] placeholder:text-[var(--muted)]/70"
          />
          {errors.message && (
            <p
              id="err-message"
              className="mt-1 text-xs font-medium text-red-600 dark:text-red-400"
            >
              {errors.message}
            </p>
          )}
        </div>

        {errors.form && (
          <p
            role="alert"
            className="rounded-lg border border-red-500/40 bg-red-500/10 p-3 text-xs font-medium text-red-700 dark:text-red-300"
          >
            {errors.form}
          </p>
        )}

        <div className="flex flex-col gap-3 pt-1 sm:flex-row sm:items-center sm:justify-between">
          <button
            type="submit"
            disabled={submitting}
            className="btn-primary h-11 px-5 text-sm disabled:opacity-60 cursor-pointer"
          >
            <Send className="h-4 w-4" aria-hidden="true" />
            <span>
              {submitting
                ? isHi
                  ? f.submitting
                  : "Sending..."
                : isHi
                  ? f.submit
                  : "Send enquiry"}
            </span>
          </button>
          <p className="text-xs text-[var(--muted)]">
            {isHi ? f.langHint : "You can write in English, Hindi or Hinglish."}
          </p>
        </div>
      </div>
    </form>
  );
}
