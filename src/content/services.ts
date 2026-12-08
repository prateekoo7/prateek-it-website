export type ServiceIconId = "website" | "mobile" | "seo" | "marketing";

export interface ServiceItem {
  id: ServiceIconId;
  slug: string;
  href: string;
  title: string;
  shortTitle: string;
  scopeBadge: string;
  imageSrc: string;
  imageAlt: string;
  tagline: string;
  summary: string;
  deliveryTime: string;
  whoItIsFor: string[];
  deliverables: string[];
  whatWeAvoid: string[];
  technologies: string[];
  whatsappMessage: string;
  faqCategory: string;
  seo: {
    title: string;
    description: string;
  };
}

export const services: ServiceItem[] = [
  {
    id: "website",
    slug: "website-development",
    href: "/services/website-development",
    title: "Website Development",
    shortTitle: "Websites",
    scopeBadge: "Static · Business · E-commerce",
    imageSrc: "/showcase/hotel-website.webp",
    imageAlt:
      "Isometric studio visual of a desktop browser layout and responsive mobile website frame",
    tagline:
      "Fast, mobile-friendly static, business and e-commerce websites built for real customers.",
    summary:
      "From a clean 5-page business profile to a full online store with UPI and card payments, built so customers can find you and contact you in seconds.",
    deliveryTime: "5 days to 5 weeks depending on scope",
    whoItIsFor: [
      "Clinics, coaching institutes, restaurants and service businesses needing credibility on Google.",
      "Established businesses replacing slow or outdated websites that break on mobile phones.",
      "Retailers and wholesalers ready to take online orders with Razorpay or Cashfree.",
    ],
    deliverables: [
      "Mobile-first responsive layout tested on small Android screens",
      "Direct WhatsApp, call and enquiry form integration",
      "Clean on-page SEO setup with proper headings, sitemap and structured data",
      "HTTPS security, fast page loads and clean handover of code and accounts",
    ],
    whatWeAvoid: [
      "Bloated templates that take seconds to load on 4G connections",
      "Locking your domain or website code inside a proprietary platform",
      "Unnecessary monthly retainers just to keep a simple static page online",
    ],
    technologies: ["Next.js", "TypeScript", "Tailwind CSS", "WordPress", "Razorpay"],
    whatsappMessage:
      "Hello Prateek, I want to get a website built for my business. Can we discuss which features fit best?",
    faqCategory: "Websites",
    seo: {
      title: "Website Development | Static, Business & E-commerce",
      description:
        "Custom static, business and e-commerce website development. Fast mobile design, clear features and full code ownership.",
    },
  },
  {
    id: "mobile",
    slug: "mobile-app-development",
    href: "/services/mobile-app-development",
    title: "Mobile App Development",
    shortTitle: "Mobile Apps",
    scopeBadge: "Android & iOS",
    imageSrc: "/showcase/mobile-app.webp",
    imageAlt:
      "Isometric studio visual of two modern Android and iOS smartphone app interfaces",
    tagline:
      "Android and iOS apps designed for booking, local delivery, internal operations and customer loyalty.",
    summary:
      "Practical cross-platform mobile apps for businesses that genuinely benefit from push notifications, offline access or repeat daily use.",
    deliveryTime: "6 to 12 weeks after scope confirmation",
    whoItIsFor: [
      "Businesses with repeat customers who order, book or track status regularly.",
      "Institutes, gyms, clinics or delivery teams needing Android and iOS apps from one codebase.",
      "Founders validating a clear mobile workflow with an initial usable version.",
    ],
    deliverables: [
      "Android and iOS builds from a unified React Native or Flutter codebase",
      "Secure backend API, database and user login (phone OTP or email)",
      "Push notifications, order or booking screens and admin dashboard",
      "Submission support for Google Play Store and Apple App Store",
    ],
    whatWeAvoid: [
      "Building an unnecessary mobile app when a fast mobile website solves the problem better",
      "Holding store developer accounts under an agency name instead of your own business",
    ],
    technologies: ["React Native", "Flutter", "TypeScript", "REST API", "PostgreSQL"],
    whatsappMessage:
      "Hello Prateek, I am exploring a mobile app (Android / iOS) and would like to discuss features.",
    faqCategory: "Apps",
    seo: {
      title: "Mobile App Development | Android & iOS Apps | Prateek",
      description:
        "Android and iOS mobile app development with practical scope, clean admin panels and direct Play Store and App Store guidance.",
    },
  },
  {
    id: "seo",
    slug: "seo",
    href: "/services/seo",
    title: "Search Engine Optimization (SEO)",
    shortTitle: "SEO",
    scopeBadge: "Local & Growth SEO",
    imageSrc: "/showcase/clinic-website.webp",
    imageAlt:
      "Editorial studio visual showing a search bar, top search result card, and upward visibility trend line",
    tagline:
      "Honest local and organic SEO to help customers searching on Google find your business.",
    summary:
      "Technical cleanup, Google Business Profile optimization and clear service pages written for how real customers search.",
    deliveryTime: "Ongoing monthly work (typical results in 3 to 6 months)",
    whoItIsFor: [
      "Local businesses and clinics wanting stronger Google Maps and regional search visibility.",
      "Service providers with a website that does not appear when customers search their category.",
      "Growing brands targeting wider regional or national search demand over time.",
    ],
    deliverables: [
      "Google Business Profile audit, categories, service areas and photo/post structure",
      "On-page titles, meta descriptions, structured schema markup and internal linking",
      "Technical speed, crawlability, Search Console and indexing fixes",
      "Plain-English monthly report showing impressions, clicks and enquiries",
    ],
    whatWeAvoid: [
      "Unrealistic promises of first-page rankings in days — nobody controls Google's algorithm",
      "Spammy backlinks or automated keyword stuffing that risk search penalties",
    ],
    technologies: ["Search Console", "GA4", "Structured Schema", "Core Web Vitals"],
    whatsappMessage:
      "Hello Prateek, I want help with Local SEO and Google visibility for my business.",
    faqCategory: "SEO and marketing",
    seo: {
      title: "SEO Services | Local & Organic Search | Prateek",
      description:
        "Honest local and organic SEO. Google Business Profile, technical fixes and clear reporting with realistic 3-6 month timelines.",
    },
  },
  {
    id: "marketing",
    slug: "digital-marketing",
    href: "/services/digital-marketing",
    title: "Digital Marketing",
    shortTitle: "Digital Marketing",
    scopeBadge: "Meta Ads · Google Ads · Social",
    imageSrc: "/showcase/ecommerce-store.webp",
    imageAlt:
      "Isometric studio visual showing an ad campaign card, audience target rings, WhatsApp icon, and campaign growth curve",
    tagline:
      "Targeted Meta and Google Ads plus consistent social media management with full account transparency.",
    summary:
      "Reach buyers through focused ad campaigns and consistent social updates where you always control your own ad account and budget.",
    deliveryTime: "Campaign launch within 5 to 7 working days",
    whoItIsFor: [
      "Clinics, coaching centers, retail stores and service providers needing steady enquiries.",
      "Businesses launching a seasonal offer, new branch or online store.",
      "Owners who want consistent, clean social media presence without agency fluff.",
    ],
    deliverables: [
      "Meta (Instagram and Facebook) and Google Search ad setup and audience targeting",
      "Ad copy, creative direction and landing page alignment for enquiry conversion",
      "Conversion tracking so you know which campaigns generate WhatsApp or form leads",
      "Direct billing: your ad budget is paid straight to Meta or Google from your own account",
    ],
    whatWeAvoid: [
      "Mixing management work with ad spend inside an opaque agency account",
      "Chasing vanity likes and views that do not bring real enquiries",
    ],
    technologies: ["Google Ads", "Meta Ads", "GA4", "UTM Tracking", "Landing Pages"],
    whatsappMessage:
      "Hello Prateek, I want to discuss Google/Meta ads or social media management for my business.",
    faqCategory: "SEO and marketing",
    seo: {
      title: "Digital Marketing | Meta Ads, Google Ads & Social | Prateek",
      description:
        "Transparent digital marketing services. Social media management, Meta and Google Ads with direct ad-account ownership.",
    },
  },
];

export function getServiceBySlug(slug: string): ServiceItem | undefined {
  return services.find((service) => service.slug === slug);
}
