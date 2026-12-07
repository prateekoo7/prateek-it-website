export interface FaqItem {
  id: string;
  group:
    | "Getting started"
    | "Websites"
    | "Apps"
    | "SEO and marketing"
    | "Ownership and handover"
    | "After launch";
  question: string;
  answer: string;
  featuredOnHome?: boolean;
}

export const faqGroups: FaqItem["group"][] = [
  "Getting started",
  "Websites",
  "Apps",
  "SEO and marketing",
  "Ownership and handover",
  "After launch",
];

export const faqs: FaqItem[] = [
  // Getting started
  {
    id: "how-to-start",
    group: "Getting started",
    question: "How do we start a project and what do you need from me?",
    answer:
      "Send a message on WhatsApp or call to share what your business does. To begin, I only need your business details, contact info, logo (if you have one) and rough notes on your services. We can talk in Hindi, Hinglish or English.",
    featuredOnHome: true,
  },
  {
    id: "remote-collaboration",
    group: "Getting started",
    question: "How do we collaborate and review progress during the build?",
    answer:
      "Everything runs smoothly over phone, WhatsApp and screen-share. You receive a live private preview link at key stages so you can test every page and button on your own phone before launch.",
  },
  {
    id: "no-content-yet",
    group: "Getting started",
    question: "What if I do not have photos or written text ready?",
    answer:
      "That is common for small businesses. During our initial call, I ask straightforward questions about your services and help structure clean, honest text. Optional copywriting and basic branding are also available as add-ons.",
  },

  // Websites
  {
    id: "static-vs-business",
    group: "Websites",
    question: "Should I pick a basic static website or a business website?",
    answer:
      "If your services rarely change and you want a fast, straightforward profile on Google, a basic static website is ideal. If you plan to update notices, add pages yourself or build deeper SEO pages, choose the Business website.",
    featuredOnHome: true,
  },
  {
    id: "mobile-friendly",
    group: "Websites",
    question: "Will my website work properly on everyday Android phones and 4G?",
    answer:
      "Yes. Most visitors open business websites on smartphones. Every layout is designed mobile-first, kept lightweight without heavy scripts, and tested across real phone screen sizes.",
  },
  {
    id: "ecommerce-payments",
    group: "Websites",
    question: "Which payment methods can my e-commerce website accept?",
    answer:
      "Through Razorpay or Cashfree, your store can accept UPI (GPay, PhonePe, Paytm), debit and credit cards, netbanking and Cash on Delivery. Payouts settle directly into your business bank account.",
  },

  // Apps
  {
    id: "need-mobile-app",
    group: "Apps",
    question: "Does my business actually need a mobile app or just a website?",
    answer:
      "If customers only look up your services or contact details occasionally, a mobile-friendly website is faster to launch and easier to maintain. A mobile app makes sense when customers place repeat orders, track bookings or need push notifications.",
    featuredOnHome: true,
  },
  {
    id: "app-store-accounts",
    group: "Apps",
    question: "Under whose account are Google Play Store and Apple App Store apps published?",
    answer:
      "Apps are published under your own Google Play Console and Apple Developer Program accounts so your company retains full control of the app listing, reviews and store assets.",
  },

  // SEO and marketing
  {
    id: "seo-timeline-honest",
    group: "SEO and marketing",
    question: "How long does SEO take and can you guarantee rank 1 on Google?",
    answer:
      "SEO usually takes 3 to 6 months of consistent work to show steady growth in impressions and enquiries. Nobody can honestly guarantee a specific Google rank because search algorithms belong to Google, not any agency.",
    featuredOnHome: true,
  },
  {
    id: "ads-account-control",
    group: "SEO and marketing",
    question: "Who controls the Meta and Google Ads account and ad spend?",
    answer:
      "You do. Your ad account and payment method stay under your direct ownership so you always see exact spend, clicks and enquiries. Management covers campaign setup, targeting, tracking and weekly optimization.",
  },

  // Ownership and handover
  {
    id: "ownership-domain-code",
    group: "Ownership and handover",
    question: "Who owns the domain name, website code and accounts?",
    answer:
      "You do. The domain, hosting account, Google Analytics, Google Business Profile and final source code belong to you. You are never locked into any platform or middleman.",
    featuredOnHome: true,
  },
  {
    id: "handover-details",
    group: "Ownership and handover",
    question: "What is included in the final project handover?",
    answer:
      "You receive your full source code repository or archive, admin login details, walkthrough instructions on updating content, and confirmation that your domain and analytics accounts are connected cleanly.",
  },

  // After launch
  {
    id: "after-launch-support",
    group: "After launch",
    question: "What happens if I need changes or help after my website goes live?",
    answer:
      "Every business website includes post-launch support for bug fixes and a walkthrough on how to edit content. For ongoing updates, backups and peace of mind, you can request updates as needed or opt for ongoing maintenance.",
    featuredOnHome: true,
  },
  {
    id: "upgrade-later",
    group: "After launch",
    question: "Can I start with a basic website now and add features later?",
    answer:
      "Yes. Many businesses start with a 5-page static website to get online quickly and add a CMS, blog, extra service pages or e-commerce checkout later as demand grows.",
  },
];
