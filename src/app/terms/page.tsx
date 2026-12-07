import { TermsView } from "@/components/LegalViews";
import { JsonLd } from "@/components/JsonLd";
import { buildBreadcrumbSchema, buildPageMetadata } from "@/lib/seo";

export const ensureStatic = "navigation";

export const metadata = buildPageMetadata({
  title: "Terms of Service | Prateek IT Solutions",
  description:
    "Standard project scope, third-party accounts, domain ownership and post-launch support terms for Prateek.",
  path: "/terms",
});

export default function TermsPage() {
  return (
    <>
      <JsonLd
        data={buildBreadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Terms of Service", path: "/terms" },
        ])}
      />
      <TermsView />
    </>
  );
}
