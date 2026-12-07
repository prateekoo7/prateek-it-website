export interface NavItem {
  label: string;
  href: string;
}

export interface ProcessStep {
  step: string;
  title: string;
  summary: string;
  detail: string;
}

export interface VerifiableClaim {
  title: string;
  description: string;
  howToCheck: string;
}

export const siteConfig = {
  brandName: "Prateek",
  roleTitle: "Freelance IT Solutions Provider",
  phone: "+91 80762 11044",
  phoneHref: "tel:+918076211044",
  whatsappNumber: "918076211044",
  email: "prateekpandeyra1@gmail.com",
  emailHref: "mailto:prateekpandeyra1@gmail.com",
  siteUrl:
    process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") ||
    process.env.URL?.replace(/\/$/, "") ||
    process.env.DEPLOY_PRIME_URL?.replace(/\/$/, "") ||
    (process.env.VERCEL_PROJECT_PRODUCTION_URL
      ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
      : process.env.VERCEL_URL
        ? `https://${process.env.VERCEL_URL}`
        : "https://example.com"),
  workingHours: "Monday to Saturday, 10:00 AM to 7:00 PM IST",
  languages: ["English", "Hindi", "Hinglish"],
  social: {
    github: "",
    linkedin: "",
    instagram: "",
    x: "",
  },
  navigation: [
    { label: "Services", href: "/services" },
    { label: "Plans", href: "/pricing" },
    { label: "FAQ", href: "/faq" },
    { label: "About", href: "/about" },
    { label: "Contact", href: "/contact" },
  ] satisfies NavItem[],
  whatsappMessages: {
    general:
      "Hello Prateek, I am looking for IT services for my business. Could we discuss my requirements?",
    website:
      "Hello Prateek, I would like to discuss a website project for my business.",
    mobileApp: "Hello Prateek, I would like to discuss a mobile app project.",
    seo: "Hello Prateek, I would like to discuss SEO for my business.",
    marketing:
      "Hello Prateek, I would like to discuss digital marketing and ads.",
    pricing:
      "Hello Prateek, I reviewed your plans and features and would like to discuss what fits my business.",
  },
} as const;

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export const homeContent = {
  hero: {
    eyebrow: "Websites · Mobile Apps · SEO · Ads",
    h1: "Websites, apps and digital marketing for growing businesses",
    supporting:
      "Plain explanations, feature-focused packages and direct engineering support for shops, clinics, coaching institutes and service businesses.",
    facts: [
      "Clear scope before work starts",
      "You own your domain and code",
      "Support after launch",
    ],
  },
  process: [
    {
      step: "01",
      title: "Talk",
      summary: "A short call or WhatsApp chat in Hindi, Hinglish or English.",
      detail:
        "We discuss your business, who your customers are, what pages or features you actually need, and what can wait for later.",
    },
    {
      step: "02",
      title: "Scope",
      summary: "Written feature list, clear scope and realistic delivery timeline.",
      detail:
        "You receive a clear breakdown of included features, optional add-ons and third-party account requirements before starting.",
    },
    {
      step: "03",
      title: "Design",
      summary: "Layout structure and content preview before full coding.",
      detail:
        "You review the page flow, mobile layout and wording early so changes are simple and there are no surprises at the end.",
    },
    {
      step: "04",
      title: "Build and review",
      summary: "Clean development tested on real mobile screens and connections.",
      detail:
        "You get a private preview link to click through every page, test forms and check spelling on your own phone before launch.",
    },
    {
      step: "05",
      title: "Launch and support",
      summary: "Live deployment, handover of accounts and post-launch help.",
      detail:
        "Your domain, hosting and source code remain under your ownership. After launch, help with small fixes and guidance is one message away.",
    },
  ] satisfies ProcessStep[],
  verify: [
    {
      title: "Full account and code ownership",
      description:
        "Your domain name, hosting account, Google Business Profile, ad accounts and source code repository are registered in your name or transferred directly to you.",
      howToCheck:
        "Ask for your domain registrar login, hosting dashboard access and source code archive at handover.",
    },
    {
      title: "Inspect this website's own build quality",
      description:
        "This website is built with the same engineering standards offered to clients: static HTML output, semantic landmarks, dark and light modes, zero layout shift and accessible keyboard navigation.",
      howToCheck:
        "Run Chrome DevTools Lighthouse or PageSpeed Insights on this site, press Tab to navigate by keyboard, or view page source to check clean metadata.",
    },
    {
      title: "Clear deliverables and honest timelines",
      description:
        "Every timeline, feature and deliverable on this site is realistic and verifiable. Where third-party accounts or SEO timelines apply, they are stated openly upfront.",
      howToCheck:
        "Compare the written scope checklist with the live website before final handover.",
    },
    {
      title: "Direct communication with the person building it",
      description:
        "No sales middlemen or rotating account managers. The person who plans your project is the same engineer designing, coding and supporting it.",
      howToCheck:
        "Speak directly on call or WhatsApp before starting and verify every technical decision.",
    },
  ] satisfies VerifiableClaim[],
};
