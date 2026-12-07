import { ServicesView } from "@/components/ServicesView";
import { JsonLd } from "@/components/JsonLd";
import { buildBreadcrumbSchema, buildPageMetadata } from "@/lib/seo";

export const ensureStatic = "navigation";

export const metadata = buildPageMetadata({
  title: "IT Services | Websites, Mobile Apps, SEO & Marketing",
  description:
    "Website development, Android and iOS mobile apps, SEO and Meta/Google Ads for businesses with clear deliverables and direct support.",
  path: "/services",
});

export default function ServicesPage() {
  return (
    <>
      <JsonLd
        data={buildBreadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Services", path: "/services" },
        ])}
      />
      <ServicesView />
    </>
  );
}
