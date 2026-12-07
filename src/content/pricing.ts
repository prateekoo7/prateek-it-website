export type PricingCategory = "website" | "app" | "seo" | "marketing";

export interface PricingTier {
  id: string;
  name: string;
  category: PricingCategory;
  tierSummary: string;
  scopeLabel: string;
  badge?: string;
  deliveryTime: string;
  whoItIsFor: string;
  included: string[];
  technicalDetails: string[];
  optionalAdditions: string[];
  notIncluded: string[];
  importantNote?: string;
  whatsappMessage: string;
}

export interface AddonItem {
  name: string;
  scopeNote: string;
  notes: string;
}

export interface ComparisonRow {
  feature: string;
  staticSite: string;
  businessSite: string;
  ecommerceSite: string;
  mobileApp: string;
}

export const pricingTiers: PricingTier[] = [
  {
    id: "basic-static",
    name: "Basic static website",
    category: "website",
    tierSummary: "Essential 5-page online profile",
    scopeLabel: "Static build",
    deliveryTime: "5–7 working days",
    whoItIsFor:
      "Local shops, doctors, consultants and small service providers who need a fast, trustworthy online presence with clear contact options.",
    included: [
      "Up to 5 clean pages (Home, About, Services, Gallery or FAQ, Contact)",
      "Mobile-first design tested across Android phones and desktops",
      "Direct Call, WhatsApp chat and enquiry form integration",
      "Search-friendly titles, descriptions and clean navigation",
      "HTTPS security setup and launch on reliable hosting",
    ],
    technicalDetails: [
      "Static Next.js or clean HTML/CSS/TypeScript build",
      "Semantic HTML5 landmarks and WCAG AA color contrast",
      "Sitemap.xml, robots.txt and Open Graph share tags",
      "Full source code handover via ZIP or Git repository",
    ],
    optionalAdditions: [
      "More than 5 pages or multi-language (Hindi + English) layouts",
      "Logo design or full page copywriting from scratch",
      "Custom booking calendar or interactive calculator widgets",
    ],
    notIncluded: [
      "Domain name registration and third-party hosting renewals",
      "Self-editable CMS admin dashboard",
      "Ongoing monthly SEO or paid ad campaigns",
    ],
    whatsappMessage:
      "Hello Prateek, I am interested in the Basic static website package. Can you share details?",
  },
  {
    id: "business-website",
    name: "Business website",
    category: "website",
    tierSummary: "Multi-page site with CMS & SEO structure",
    scopeLabel: "CMS + SEO build",
    badge: "Most popular",
    deliveryTime: "10–15 working days",
    whoItIsFor:
      "Growing businesses, clinics, coaching institutes and B2B firms that need a multi-page site, easy content updates and strong SEO structure.",
    included: [
      "Up to 12 custom-structured pages with clear service breakdowns",
      "Content management setup so you can update text, photos or notices yourself",
      "Lead capture forms with spam protection and email/WhatsApp alerts",
      "Structured schema markup and Google Analytics setup",
      "30 days of post-launch technical support and walkthrough training",
    ],
    technicalDetails: [
      "Next.js App Router or lightweight WordPress / headless CMS setup",
      "Automated image optimization and Core Web Vitals tuning",
      "Security headers, honeypot form validation and backup guide",
      "Clean component code and full account ownership",
    ],
    optionalAdditions: [
      "Custom calculators, student/patient portals or login areas",
      "Bilingual content structure (English and Hindi pages)",
      "CRM integration or custom API connections",
    ],
    notIncluded: [
      "Domain registration, hosting and paid third-party plugin licenses",
      "Monthly SEO retainers or paid advertising campaigns",
    ],
    whatsappMessage:
      "Hello Prateek, I am interested in the Business website package. Can we discuss the features?",
  },
  {
    id: "ecommerce-website",
    name: "E-commerce website",
    category: "website",
    tierSummary: "Online store with catalog & checkout",
    scopeLabel: "Online store build",
    deliveryTime: "3–5 weeks",
    whoItIsFor:
      "Retail stores, boutiques, pharmacies and brands ready to sell products online with UPI, cards and Cash on Delivery.",
    included: [
      "Product catalog with categories, variants (size/color), search and filters",
      "Shopping cart, checkout flow and order confirmation emails",
      "Indian payment gateway setup (UPI, cards, netbanking via Razorpay/Cashfree)",
      "Admin dashboard to add products, update stock, set shipping and track orders",
      "Invoice structure and basic shipping zone configuration",
    ],
    technicalDetails: [
      "Next.js + headless commerce or WooCommerce depending on catalog workflow",
      "Webhook-verified payment status handling and SSL checkout",
      "Product schema markup for rich search snippets",
      "Admin training session after launch",
    ],
    optionalAdditions: [
      "Bulk initial catalog upload beyond sample product setup",
      "Courier API automation (Shiprocket/Delhivery) or ERP sync",
      "Multi-vendor marketplace features or subscription billing",
    ],
    notIncluded: [
      "Payment gateway platform accounts and transaction settlements",
      "Product photography and bulk catalog entry beyond initial sample items",
      "Domain and commerce-grade hosting accounts",
    ],
    whatsappMessage:
      "Hello Prateek, I am interested in the E-commerce website package. Can we discuss store features?",
  },
  {
    id: "mobile-app",
    name: "Mobile app (Android and iOS)",
    category: "app",
    tierSummary: "Cross-platform mobile app + admin panel",
    scopeLabel: "Android & iOS",
    deliveryTime: "6–12 weeks",
    whoItIsFor:
      "Businesses needing a dedicated Android and iOS app for customer orders, bookings, classes, loyalty or field staff operations.",
    included: [
      "Android and iOS apps built cleanly from a shared codebase",
      "Phone OTP or email login, user profile and core business workflow screens",
      "Backend API, database and lightweight web admin panel",
      "Push notifications and build preparation for Play Store and App Store",
    ],
    technicalDetails: [
      "React Native or Flutter frontend with TypeScript / Dart",
      "REST API backend with PostgreSQL or managed cloud database",
      "Role-based access control and crash/error monitoring",
      "Source repository handover upon completion",
    ],
    optionalAdditions: [
      "Multiple user roles (customer, delivery partner, vendor, admin)",
      "Live GPS tracking, in-app chat, video streaming or offline sync",
      "Third-party integrations (WhatsApp API, payment gateways, SMS OTP)",
    ],
    notIncluded: [
      "Google Play Console and Apple Developer Program account registrations (held directly in your business name)",
      "Cloud server hosting, SMS OTP credits and map API usage",
    ],
    importantNote:
      "Google Play Console and Apple Developer Program accounts are registered directly under your own business name so you retain full store ownership.",
    whatsappMessage:
      "Hello Prateek, I am interested in a Mobile app (Android and iOS) and would like to discuss features.",
  },
  {
    id: "local-seo",
    name: "Local SEO",
    category: "seo",
    tierSummary: "Google Business & regional search",
    scopeLabel: "Monthly service",
    deliveryTime: "Ongoing (3–6 months typical horizon)",
    whoItIsFor:
      "Shops, clinics, salons, coaching centers and service businesses wanting stronger visibility on Google Search and Google Maps.",
    included: [
      "Google Business Profile optimization, categories and service listings",
      "On-page title, description and heading improvements for key service pages",
      "LocalBusiness schema markup and Google Search Console monitoring",
      "Simple monthly progress summary showing calls, clicks and search queries",
    ],
    technicalDetails: [
      "Search Console index coverage and crawl error resolution",
      "Core Web Vitals speed checks and broken link cleanup",
      "Structured business listing consistency review",
    ],
    optionalAdditions: [
      "Coverage for multiple branches or service locations",
      "Dedicated new service landing pages drafted each month",
      "Upgrading to Growth SEO for competitive categories and regular content",
    ],
    notIncluded: [
      "Paid Google Ads spend",
      "Full website rebuild (handled separately if current site needs rebuilding)",
    ],
    importantNote:
      "SEO usually takes 3 to 6 months to show steady movement, and nobody can guarantee specific Google rankings.",
    whatsappMessage:
      "Hello Prateek, I am interested in Local SEO services for my business.",
  },
  {
    id: "growth-seo",
    name: "Growth SEO",
    category: "seo",
    tierSummary: "Content pages & technical SEO",
    scopeLabel: "Monthly service",
    deliveryTime: "Ongoing (3–6 months typical horizon)",
    whoItIsFor:
      "Businesses competing across wider search categories that need regular content pages, keyword research and deeper technical SEO.",
    included: [
      "Everything in Local SEO plus keyword and competitor gap research",
      "Search-focused articles or landing pages drafted and published monthly",
      "Internal linking structure and technical schema expansion",
      "Monthly review call and plain-language traffic and lead report",
    ],
    technicalDetails: [
      "Search intent mapping and structured content briefs",
      "Canonical, redirect and duplicate content hygiene",
      "Conversion tracking with GA4 and Search Console",
    ],
    optionalAdditions: [
      "Higher monthly publishing frequency or large e-commerce catalog SEO",
      "Technical migration support for existing multi-page sites",
    ],
    notIncluded: [
      "Buying spammy backlinks or guaranteed ranking claims",
      "Paid search or social advertising spend",
    ],
    importantNote:
      "SEO usually takes 3 to 6 months and nobody can guarantee rankings.",
    whatsappMessage:
      "Hello Prateek, I am interested in Growth SEO for my website.",
  },
  {
    id: "social-media",
    name: "Social media management",
    category: "marketing",
    tierSummary: "Consistent branded social presence",
    scopeLabel: "Monthly service",
    deliveryTime: "Ongoing monthly",
    whoItIsFor:
      "Businesses that want clean, reliable Instagram and Facebook updates without spending hours designing posts themselves.",
    included: [
      "Monthly content calendar aligned with your offers and seasons",
      "Branded static/carousel posts or short graphic reels each month",
      "Captions written in clear English or Hinglish for your audience",
      "Consistent scheduling and basic profile hygiene",
    ],
    technicalDetails: [
      "Meta Business Suite scheduling and UTM link tracking",
      "Consistent brand typography and color templates",
    ],
    optionalAdditions: [
      "Higher posting frequency or custom video editing",
      "Managing multiple brand pages across Instagram, Facebook and LinkedIn",
    ],
    notIncluded: [
      "Paid Meta boost or ad campaigns (covered under Ads management)",
      "Active 24/7 customer support replies in DMs",
    ],
    whatsappMessage:
      "Hello Prateek, I am interested in Social media management for my business.",
  },
  {
    id: "ads-management",
    name: "Meta and Google Ads management",
    category: "marketing",
    tierSummary: "Lead-focused ad setup & optimization",
    scopeLabel: "Monthly service",
    deliveryTime: "5–7 working days to launch",
    whoItIsFor:
      "Businesses wanting targeted enquiries, WhatsApp leads or store visits from Meta and Google search campaigns.",
    included: [
      "Campaign structure, audience/location targeting and keyword setup",
      "Ad copy variations and conversion tracking setup (WhatsApp, call or form)",
      "Weekly bid, keyword and placement checks to reduce wasted clicks",
      "Clear monthly summary of reach, clicks, enquiries and actions taken",
    ],
    technicalDetails: [
      "Meta Pixel / Conversions API and Google Tag / GA4 event tracking",
      "Negative keyword lists and landing page alignment checks",
    ],
    optionalAdditions: [
      "Running both Google Search and Meta Ads simultaneously",
      "Designing dedicated landing pages or multiple ad variations",
    ],
    notIncluded: [
      "Your ad spend itself — paid directly to Meta or Google from your own card or UPI",
    ],
    importantNote:
      "Your ad spend is always paid directly to Meta or Google from your own ad account; management covers strategy, setup and ongoing optimization.",
    whatsappMessage:
      "Hello Prateek, I am interested in Meta and Google Ads management.",
  },
];

export const addons: AddonItem[] = [
  {
    name: "Domain registration guidance",
    scopeNote: "Optional add-on",
    notes:
      "Registered directly in your name (.in or .com) with full registrar access.",
  },
  {
    name: "Hosting setup",
    scopeNote: "Optional add-on",
    notes:
      "Static sites can run on standard modern hosting; dynamic or WordPress sites are configured on reliable cloud or shared hosting.",
  },
  {
    name: "Ongoing maintenance",
    scopeNote: "Optional support",
    notes:
      "Covers periodic backups, dependency/security updates and minor text or photo swaps.",
  },
  {
    name: "Logo and basic branding",
    scopeNote: "Optional add-on",
    notes:
      "Clean vector logo, color palette and social profile kit if you do not have one yet.",
  },
  {
    name: "Content writing",
    scopeNote: "Optional add-on",
    notes:
      "Clear, plain-language page copy written after a brief interview about your business.",
  },
  {
    name: "Business email setup",
    scopeNote: "Optional add-on",
    notes:
      "Professional name@yourdomain.com setup via Google Workspace or Zoho Mail.",
  },
  {
    name: "Extra pages & custom modules",
    scopeNote: "Optional add-on",
    notes:
      "Additional service, branch or landing pages added beyond your base package.",
  },
];

export const websiteAndAppComparison: ComparisonRow[] = [
  {
    feature: "Typical delivery",
    staticSite: "5–7 working days",
    businessSite: "10–15 working days",
    ecommerceSite: "3–5 weeks",
    mobileApp: "6–12 weeks",
  },
  {
    feature: "Primary goal",
    staticSite: "Clear profile & enquiries",
    businessSite: "Trust, updates & SEO",
    ecommerceSite: "Selling products online",
    mobileApp: "Repeat customer app usage",
  },
  {
    feature: "Best suited for",
    staticSite: "Shops, doctors, consultants",
    businessSite: "Growing clinics, institutes, firms",
    ecommerceSite: "Retailers & online brands",
    mobileApp: "Repeat orders & workflows",
  },
  {
    feature: "Content editing",
    staticSite: "Developer-updated or static",
    businessSite: "Easy CMS included",
    ecommerceSite: "Product & order dashboard",
    mobileApp: "Connected admin panel",
  },
  {
    feature: "UPI & card checkout",
    staticSite: "Not included",
    businessSite: "Optional payment link",
    ecommerceSite: "Built-in gateway checkout",
    mobileApp: "Optional gateway integration",
  },
  {
    feature: "Ownership",
    staticSite: "Your domain & source code",
    businessSite: "Your domain & source code",
    ecommerceSite: "Your domain & source code",
    mobileApp: "Your store accounts & code",
  },
];

export const planPolicies = {
  howScopingWorks: [
    "Every project starts with a free short call or WhatsApp discussion to understand which features you actually need.",
    "You receive a written feature checklist and timeline before any work begins.",
    "We recommend the simplest package that fits your business instead of adding features you will not use.",
  ],
  thirdPartyAccounts: [
    {
      item: "Domain name (.in or .com)",
      ownership: "Registered in your own name",
      note: "Managed directly at your domain registrar (such as Porkbun, Cloudflare or Namecheap) with full login access.",
    },
    {
      item: "Website hosting",
      ownership: "Under your own account",
      note: "Static business sites run cleanly on modern static hosting; CMS and e-commerce sites run on dedicated cloud or shared hosting.",
    },
    {
      item: "SSL certificate (HTTPS)",
      ownership: "Included with setup",
      note: "Standard HTTPS encryption configured automatically via Let's Encrypt or your hosting provider.",
    },
    {
      item: "App store accounts (mobile apps only)",
      ownership: "Your Google Play & Apple Developer accounts",
      note: "Registered directly under your business name so your company owns the app listing.",
    },
  ],
  handoverNote:
    "At launch, all source code, admin credentials, analytics access and hosting/domain details are handed over cleanly along with a short walkthrough.",
};
