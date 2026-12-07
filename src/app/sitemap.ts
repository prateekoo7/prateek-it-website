import type { MetadataRoute } from "next";
import { siteConfig } from "@/content/site";

const routes = [
  { path: "", priority: 1.0, changeFrequency: "monthly" as const },
  { path: "/services", priority: 0.9, changeFrequency: "monthly" as const },
  {
    path: "/services/website-development",
    priority: 0.9,
    changeFrequency: "monthly" as const,
  },
  {
    path: "/services/mobile-app-development",
    priority: 0.85,
    changeFrequency: "monthly" as const,
  },
  { path: "/services/seo", priority: 0.85, changeFrequency: "monthly" as const },
  {
    path: "/services/digital-marketing",
    priority: 0.85,
    changeFrequency: "monthly" as const,
  },
  { path: "/pricing", priority: 0.9, changeFrequency: "monthly" as const },
  { path: "/faq", priority: 0.8, changeFrequency: "monthly" as const },
  { path: "/about", priority: 0.7, changeFrequency: "monthly" as const },
  { path: "/contact", priority: 0.85, changeFrequency: "monthly" as const },
  { path: "/privacy-policy", priority: 0.3, changeFrequency: "yearly" as const },
  { path: "/terms", priority: 0.3, changeFrequency: "yearly" as const },
];

export default function sitemap(): MetadataRoute.Sitemap {
  return routes.map((route) => ({
    url: `${siteConfig.siteUrl}${route.path}`,
    changeFrequency: route.changeFrequency,
    priority: route.priority,
  }));
}
