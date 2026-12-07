import { AboutView } from "@/components/AboutView";
import { JsonLd } from "@/components/JsonLd";
import { buildBreadcrumbSchema, buildPageMetadata } from "@/lib/seo";

export const ensureStatic = "navigation";

export const metadata = buildPageMetadata({
  title: "About Prateek | Freelance IT Solutions Provider",
  description:
    "Meet Prateek, an independent software engineer helping small and growing businesses build websites, mobile apps, SEO and marketing.",
  path: "/about",
});

export default function AboutPage() {
  return (
    <>
      <JsonLd
        data={buildBreadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "About", path: "/about" },
        ])}
      />
      <AboutView />
    </>
  );
}
