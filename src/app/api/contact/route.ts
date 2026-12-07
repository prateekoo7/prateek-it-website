import { NextResponse } from "next/server";
import { buildWhatsAppUrl, siteConfig } from "@/content/site";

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

  const errors: Record<string, string> = {};

  if (name.length < 2 || name.length > 80) {
    errors.name = "Please enter your name (2 to 80 characters).";
  }

  if (contact.length < 5 || contact.length > 120) {
    errors.contact =
      "Please enter a valid phone number or email address (5 to 120 characters).";
  }

  if (message.length < 10 || message.length > 1200) {
    errors.message =
      "Please share a brief note about your requirement (10 to 1200 characters).";
  }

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

  const forwardEndpoint = process.env.NEXT_PUBLIC_FORM_ENDPOINT?.trim();

  if (forwardEndpoint) {
    try {
      const upstream = await fetch(forwardEndpoint, {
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

      if (!upstream.ok) {
        return NextResponse.json(
          {
            ok: true,
            mode: "local",
            whatsappUrl,
            mailtoUrl,
          },
          { status: 200 }
        );
      }

      return NextResponse.json({
        ok: true,
        mode: "forwarded",
        whatsappUrl,
        mailtoUrl,
      });
    } catch {
      return NextResponse.json({
        ok: true,
        mode: "local",
        whatsappUrl,
        mailtoUrl,
      });
    }
  }

  return NextResponse.json({
    ok: true,
    mode: "local",
    whatsappUrl,
    mailtoUrl,
  });
}
