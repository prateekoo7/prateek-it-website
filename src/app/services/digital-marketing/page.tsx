import { getServiceBySlug } from "@/content/services";
import { ServiceDetailView } from "@/components/ServiceDetailView";
import { buildPageMetadata } from "@/lib/seo";

export const ensureStatic = "navigation";

const service = getServiceBySlug("digital-marketing")!;

export const metadata = buildPageMetadata({
  title: service.seo.title,
  description: service.seo.description,
  path: service.href,
});

export default function DigitalMarketingPage() {
  return <ServiceDetailView service={service} />;
}
