import { Breadcrumbs } from "@/components/Breadcrumbs";
import { ContactSection } from "@/components/ContactSection";
import { TechBackdrop } from "@/components/TechBackdrop";
import { JsonLd } from "@/components/JsonLd";
import { hiContent } from "@/content/hi";
import { buildBreadcrumbSchema, buildPageMetadata } from "@/lib/seo";

export const ensureStatic = "navigation";

export const metadata = buildPageMetadata({
  title: "Contact Prateek | Websites, Mobile Apps, SEO & Ads",
  description:
    "Call, WhatsApp or email Prateek for websites, mobile apps, SEO and digital marketing. Available in Hindi, Hinglish and English.",
  path: "/contact",
});

export default function ContactPage() {
  return (
    <>
      <JsonLd
        data={buildBreadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Contact", path: "/contact" },
        ])}
      />

      <section className="relative overflow-hidden">
        <TechBackdrop />
        <div className="relative z-10 mx-auto max-w-[1180px] 2xl:max-w-[1260px] px-4 py-5 sm:px-6 sm:py-7 md:py-8">
          <Breadcrumbs
            items={[{ label: "Contact", labelHi: hiContent.nav.contact }]}
          />
          <ContactSection headingLevel="h1" />
        </div>
      </section>
    </>
  );
}
