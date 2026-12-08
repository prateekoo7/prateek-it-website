export interface ShowcaseItem {
  id: string;
  tabLabel: string;
  category: string;
  title: string;
  subtitle: string;
  imageSrc: string;
  imageAlt: string;
  highlights: string[];
  builtFor: string;
  detailHref: string;
  whatsappMessage: string;
}

export const showcaseItems: ShowcaseItem[] = [
  {
    id: "hotel-hospitality",
    tabLabel: "Hotel & Hospitality",
    category: "Website Design · Hospitality",
    title: "Boutique Hotel, Suites & Banquet Booking Website",
    subtitle:
      "Warm architectural layout with room galleries, check-in availability bar, banquet enquiry and instant WhatsApp reservation flow.",
    imageSrc: "/showcase/hotel-website.webp",
    imageAlt:
      "Boutique hotel website interface showing room showcase cards, banquet hall preview, and check-in availability bar",
    highlights: [
      "Check-in, check-out and guest selector bar",
      "Deluxe Room, Executive Suite & Banquet Hall cards",
      "Direct WhatsApp & call booking without OTA commissions",
      "Fast mobile image loading for travellers on 4G",
    ],
    builtFor: "Hotels, resorts, guest houses and banquet venues",
    detailHref: "/services/website-development",
    whatsappMessage:
      "Hello Prateek, I liked the Hotel & Hospitality website design on your site. I want a similar website for my hotel/property.",
  },
  {
    id: "clinic-healthcare",
    tabLabel: "Clinic & Healthcare",
    category: "Website Design · Healthcare",
    title: "Clinic, Diagnostics & Doctor Appointment Website",
    subtitle:
      "Trust-first healthcare interface featuring doctor profiles, department cards, morning/evening slot selector and one-tap patient enquiry.",
    imageSrc: "/showcase/clinic-website.webp",
    imageAlt:
      "Healthcare clinic website interface showing doctor profile, appointment slot selector, and department cards",
    highlights: [
      "Quick appointment slot selector above the fold",
      "Department cards for Consultation, Dental and Diagnostics",
      "One-tap WhatsApp and Call enquiry buttons",
      "Clean, readable typography built for patients on mobile",
    ],
    builtFor: "Clinics, dental practices, diagnostic labs and hospitals",
    detailHref: "/services/website-development",
    whatsappMessage:
      "Hello Prateek, I liked the Clinic & Healthcare website design on your site. I need a similar website for my clinic.",
  },
  {
    id: "ecommerce-store",
    tabLabel: "E-commerce Store",
    category: "Website Design · Retail & Store",
    title: "Online Storefront with Cart & UPI Checkout",
    subtitle:
      "Conversion-focused retail catalog with category filters, color/size variants, slide-over shopping bag and UPI/card checkout.",
    imageSrc: "/showcase/ecommerce-store.webp",
    imageAlt:
      "Online e-commerce store interface showing product catalog grid, color swatches, and slide-over shopping bag with UPI checkout",
    highlights: [
      "Clean product grid with color and size variants",
      "Slide-over shopping bag with live quantity controls",
      "Razorpay / Cashfree UPI, card and COD checkout",
      "Easy admin dashboard to manage stock and orders",
    ],
    builtFor: "Apparel, retail brands, pharmacies and specialty stores",
    detailHref: "/pricing#ecommerce-website",
    whatsappMessage:
      "Hello Prateek, I liked the E-commerce Store design on your site. I want to build an online store for my products.",
  },
  {
    id: "mobile-app",
    tabLabel: "Android & iOS App",
    category: "Mobile App UI · Cross-Platform",
    title: "Customer Booking, Order Tracking & Support App",
    subtitle:
      "Clean Android and iOS screens with service categories, live order timeline, saved addresses, push alerts and built-in support chat.",
    imageSrc: "/showcase/mobile-app.webp",
    imageAlt:
      "Three side-by-side customer mobile app screens showing service home, live order status timeline, and notifications in dark mode",
    highlights: [
      "Unified Android and iOS build from one codebase",
      "Live booking and delivery status step tracker",
      "Push notifications, saved addresses and OTP login",
      "Connected admin dashboard for your operations team",
    ],
    builtFor: "Service businesses, institutes, clinics and repeat-order brands",
    detailHref: "/services/mobile-app-development",
    whatsappMessage:
      "Hello Prateek, I liked the Mobile App UI showcase on your site. I want to discuss an Android/iOS app for my business.",
  },
];
