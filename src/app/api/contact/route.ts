import { NextResponse } from "next/server";
import { buildWhatsAppUrl, siteConfig } from "@/content/site";
import { validateContactInput } from "@/lib/contact-validation";

interface ContactPayload {
  name?: unknown;
  contact?: unknown;
  service?: unknown;
  preferredMethod?: unknown;
  message?: unknown;
  website_url?: unknown;
}

const ALLOWED_SERVICES = new Set([
  "Website development",
  "Mobile app development",
  "SEO (Local / Growth)",
  "Digital marketing (Ads / Social)",
  "Not sure yet",
]);

const ALLOWED_METHODS = new Set(["WhatsApp", "Phone call", "Email"]);

const RATE_WINDOW_MS = 10 * 60 * 1000;
const RATE_MAX_REQUESTS = 8;
const rateBuckets = new Map<string, number[]>();

function getClientKey(request: Request): string {
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) {
    return forwarded.split(",")[0]?.trim() || "unknown";
  }
  return (
    request.headers.get("x-nf-client-connection-ip") ||
    request.headers.get("x-real-ip") ||
    "unknown"
  );
}

/**
 * Best-effort warm-instance rate limiter to reduce burst spam.
 */
export function checkWarmRateLimit(
  clientKey: string,
  now = Date.now()
): boolean {
  const history = rateBuckets.get(clientKey) ?? [];
  const recent = history.filter((ts) => now - ts < RATE_WINDOW_MS);
  if (recent.length >= RATE_MAX_REQUESTS) {
    rateBuckets.set(clientKey, recent);
    return false;
  }
  recent.push(now);
  rateBuckets.set(clientKey, recent);
  return true;
}

export async function POST(request: Request) {
  let body: ContactPayload;

  try {
    body = (await request.json()) as ContactPayload;
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid request payload." },
      { status: 400 }
    );
  }

  // Honeypot trap: return 200 silently for bots
  if (typeof body.website_url === "string" && body.website_url.trim() !== "") {
    return NextResponse.json({
      ok: true,
      mode: "local",
    });
  }

  const clientKey = getClientKey(request);
  if (!checkWarmRateLimit(clientKey)) {
    return NextResponse.json(
      {
        ok: false,
        error:
          "Too many enquiries sent in a short time. Please wait a few minutes or message on WhatsApp.",
      },
      { status: 429, headers: { "Retry-After": "600" } }
    );
  }

  const name = typeof body.name === "string" ? body.name.trim() : "";
  const contact = typeof body.contact === "string" ? body.contact.trim() : "";
  const service =
    typeof body.service === "string" && ALLOWED_SERVICES.has(body.service)
      ? body.service
      : "Not sure yet";
  const preferredMethod =
    typeof body.preferredMethod === "string" &&
    ALLOWED_METHODS.has(body.preferredMethod)
      ? body.preferredMethod
      : "WhatsApp";
  const message = typeof body.message === "string" ? body.message.trim() : "";

  const errors = validateContactInput({ name, contact, message });
  if (Object.keys(errors).length > 0) {
    return NextResponse.json({ ok: false, errors }, { status: 400 });
  }

  const whatsappUrl = buildWhatsAppUrl(
    `Hello Prateek, my name is ${name}. Service: ${service}. Preferred contact: ${preferredMethod} (${contact}). Details: ${message}`
  );
  const mailtoUrl = `mailto:${siteConfig.email}?subject=${encodeURIComponent(
    `Project enquiry: ${service} (${name})`
  )}&body=${encodeURIComponent(
    `Name: ${name}\nContact: ${contact}\nPreferred reply: ${preferredMethod}\nService: ${service}\n\n${message}`
  )}`;

  let forwarded = false;

  // 1. Optional Resend transactional email delivery (server-only env var)
  const resendApiKey = process.env.RESEND_API_KEY?.trim();
  const toEmail = process.env.CONTACT_TO_EMAIL?.trim() || siteConfig.email;
  const fromEmail =
    process.env.CONTACT_FROM_EMAIL?.trim() ||
    "Prateek IT Studio <onboarding@resend.dev>";

  if (resendApiKey) {
    try {
      const resendRes = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${resendApiKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from: fromEmail,
          to: [toEmail],
          ...(contact.includes("@") ? { reply_to: contact } : {}),
          subject: `New Enquiry: ${service} — ${name}`,
          text: `Name: ${name}\nContact: ${contact}\nPreferred reply: ${preferredMethod}\nService: ${service}\nSource: ${siteConfig.siteUrl}\n\nMessage:\n${message}`,
        }),
      });
      if (resendRes.ok) {
        forwarded = true;
      }
    } catch {
      // Fall through to webhook / local modes
    }
  }

  // 2. Optional server-side webhook (prefer private CONTACT_WEBHOOK_URL)
  const webhookUrl =
    process.env.CONTACT_WEBHOOK_URL?.trim() ||
    process.env.FORM_ENDPOINT?.trim() ||
    process.env.NEXT_PUBLIC_FORM_ENDPOINT?.trim();

  if (!forwarded && webhookUrl) {
    try {
      const upstream = await fetch(webhookUrl, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          name,
          contact,
          service,
          preferredMethod,
          message,
          source: siteConfig.siteUrl,
        }),
      });

      if (upstream.ok) {
        forwarded = true;
      }
    } catch {
      // Safe fallback handled below
    }
  }

  return NextResponse.json({
    ok: true,
    mode: forwarded ? "forwarded" : "local",
    whatsappUrl,
    mailtoUrl,
  });
}
