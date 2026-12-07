import { faqs } from "@/content/faq";
import { HomeView } from "@/components/HomeView";
import { JsonLd } from "@/components/JsonLd";
import { buildFaqSchema, buildPageMetadata } from "@/lib/seo";

export const ensureStatic = "navigation";

export const metadata = buildPageMetadata({
  title: "Prateek | Websites, Mobile Apps, SEO & Digital Marketing",
  description:
    "Independent IT solutions: static, business and e-commerce websites, Android and iOS mobile apps, SEO and digital marketing with clear features.",
  path: "/",
});

export default function HomePage() {
  const topFaqs = faqs.filter((f) => f.featuredOnHome).slice(0, 6);

  return (
    <>
      <JsonLd data={buildFaqSchema(topFaqs)} />
      <HomeView />
    </>
  );
}
