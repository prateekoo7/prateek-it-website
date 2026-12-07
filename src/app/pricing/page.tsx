import { PricingView } from "@/components/PricingView";
import { JsonLd } from "@/components/JsonLd";
import { buildBreadcrumbSchema, buildPageMetadata } from "@/lib/seo";

export const ensureStatic = "navigation";

export const metadata = buildPageMetadata({
  title: "Plans & Features | Websites, Apps, SEO & Ads | Prateek",
  description:
    "Compare included features across Basic static, Business and E-commerce websites, Android and iOS apps, SEO and digital marketing services.",
  path: "/pricing",
});

export default function PricingPage() {
  return (
    <>
      <JsonLd
        data={buildBreadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Plans & Features", path: "/pricing" },
        ])}
      />
      <PricingView />
    </>
  );
}
