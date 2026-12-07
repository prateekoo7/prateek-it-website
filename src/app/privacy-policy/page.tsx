import { PrivacyPolicyView } from "@/components/LegalViews";
import { JsonLd } from "@/components/JsonLd";
import { buildBreadcrumbSchema, buildPageMetadata } from "@/lib/seo";

export const ensureStatic = "navigation";

export const metadata = buildPageMetadata({
  title: "Privacy Policy | Prateek IT Solutions",
  description:
    "How contact enquiries, browser preferences and optional analytics data are handled on Prateek's website.",
  path: "/privacy-policy",
});

export default function PrivacyPolicyPage() {
  return (
    <>
      <JsonLd
        data={buildBreadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Privacy Policy", path: "/privacy-policy" },
        ])}
      />
      <PrivacyPolicyView />
    </>
  );
}
