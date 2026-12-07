export interface GlossaryItem {
  term: string;
  tag: string;
  plainMeaning: string;
  whyItMatters: string;
}

export const glossaryItems: GlossaryItem[] = [
  {
    term: "Domain",
    tag: "DNS / URL",
    plainMeaning:
      "Your website's unique address on the internet, such as yourbusiness.in or yourbusiness.com.",
    whyItMatters:
      "It stays on your visiting cards, WhatsApp links and Google listing, so registering it in your own name protects your brand.",
  },
  {
    term: "Hosting",
    tag: "SERVER",
    plainMeaning:
      "The always-on computer space where your website's files, images and pages live so visitors can open them anytime.",
    whyItMatters:
      "Reliable hosting keeps your website opening quickly on mobile data without unexpected downtime.",
  },
  {
    term: "SSL (HTTPS)",
    tag: "SECURITY",
    plainMeaning:
      "The padlock security layer that encrypts information sent between a visitor's browser and your website.",
    whyItMatters:
      "Browsers warn visitors with a 'Not Secure' label without SSL, and Google prefers HTTPS websites in search results.",
  },
  {
    term: "Responsive design",
    tag: "MOBILE UI",
    plainMeaning:
      "A layout that automatically adjusts text, buttons and images to fit phones, tablets and desktop monitors cleanly.",
    whyItMatters:
      "Most visitors open business websites on smartphones, so unreadable text or broken buttons lose real enquiries.",
  },
  {
    term: "CMS",
    tag: "CONTENT",
    plainMeaning:
      "A Content Management System is a simple login dashboard that lets you edit text, details or photos without writing code.",
    whyItMatters:
      "It saves you from waiting on a developer whenever you want to update notices, products or seasonal offers.",
  },
  {
    term: "SEO",
    tag: "SEARCH",
    plainMeaning:
      "Search Engine Optimization is the work of structuring your pages and Google Business Profile so people searching for your service can find you.",
    whyItMatters:
      "It brings customers who are actively looking for what you offer, without relying only on paid ads.",
  },
  {
    term: "Payment gateway",
    tag: "UPI / CARDS",
    plainMeaning:
      "A regulated service like Razorpay or Cashfree that safely processes UPI, debit cards and netbanking on your website.",
    whyItMatters:
      "Customers can pay immediately at checkout and funds settle straight into your verified bank account.",
  },
  {
    term: "Analytics",
    tag: "GA4 / DATA",
    plainMeaning:
      "Privacy-aware measurement tools like Google Analytics and Search Console that count visits, search keywords and button clicks.",
    whyItMatters:
      "Instead of guessing whether your website works, you can see how many people visited and clicked Call or WhatsApp.",
  },
];
