import { faqs } from "@/content/faq";
import { FaqView } from "@/components/FaqView";
import { JsonLd } from "@/components/JsonLd";
import {
  buildBreadcrumbSchema,
  buildFaqSchema,
  buildPageMetadata,
} from "@/lib/seo";

export const ensureStatic = "navigation";

export const metadata = buildPageMetadata({
  title: "FAQs | Websites, Mobile Apps & SEO | Prateek",
  description:
    "Plain answers on website packages, domain and code ownership, mobile apps, SEO timelines and post-launch support.",
  path: "/faq",
});

export default function FaqPage() {
  return (
    <>
      <JsonLd data={buildFaqSchema(faqs)} />
      <JsonLd
        data={buildBreadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "FAQ", path: "/faq" },
        ])}
      />
      <FaqView />
    </>
  );
}
