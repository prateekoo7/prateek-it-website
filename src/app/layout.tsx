import type { Metadata } from "next";
import Script from "next/script";
import { JetBrains_Mono, Manrope, Space_Grotesk } from "next/font/google";
import "./globals.css";
import { siteConfig } from "@/content/site";
import { ThemeScript } from "@/components/ThemeScript";
import { LanguageProvider } from "@/lib/i18n";
import { GlobalTechCanvas } from "@/components/GlobalTechCanvas";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { MobileActionBar } from "@/components/MobileActionBar";
import { BackToTop } from "@/components/BackToTop";
import { PageTransitionShell } from "@/components/PageTransitionShell";
import { JsonLd } from "@/components/JsonLd";
import { buildProfessionalServiceSchema } from "@/lib/seo";

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.siteUrl),
  title: "Prateek | Websites, Mobile Apps, SEO & Digital Marketing",
  description:
    "Independent IT solutions for businesses: static, business and e-commerce websites, Android and iOS mobile apps, SEO and digital marketing.",
  authors: [{ name: siteConfig.brandName }],
  keywords: [
    "website developer",
    "business website development",
    "e-commerce website developer",
    "mobile app development Android iOS",
    "SEO and digital marketing",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const gaId = process.env.NEXT_PUBLIC_GA_ID?.trim();

  return (
    <html
      lang="en-IN"
      suppressHydrationWarning
      className={`${manrope.variable} ${spaceGrotesk.variable} ${jetbrainsMono.variable} h-full antialiased`}
    >
      <head>
        <ThemeScript />
      </head>
      <body
        suppressHydrationWarning
        className="flex min-h-full flex-col bg-[var(--bg)] text-[var(--text)]"
      >
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-[var(--accent)] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-[var(--accent-fg)]"
        >
          Skip to main content
        </a>

        <JsonLd data={buildProfessionalServiceSchema()} />
        <GlobalTechCanvas />
        <LanguageProvider>
          <SiteHeader />

          <main id="main-content" className="relative z-10 flex flex-1 flex-col">
            <PageTransitionShell>{children}</PageTransitionShell>
          </main>

          <SiteFooter />
          <BackToTop />
          <MobileActionBar />
        </LanguageProvider>

        {gaId ? (
          <>
            <Script
              src={`https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(gaId)}`}
              strategy="afterInteractive"
            />
            <Script id="ga4-init" strategy="afterInteractive">
              {`window.dataLayer = window.dataLayer || []; function gtag(){dataLayer.push(arguments);} gtag('js', new Date()); gtag('config', '${gaId}');`}
            </Script>
          </>
        ) : null}
      </body>
    </html>
  );
}
