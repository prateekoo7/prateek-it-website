import { getServiceBySlug } from "@/content/services";
import { ServiceDetailView } from "@/components/ServiceDetailView";
import { buildPageMetadata } from "@/lib/seo";

export const ensureStatic = "navigation";

const service = getServiceBySlug("website-development")!;

export const metadata = buildPageMetadata({
  title: service.seo.title,
  description: service.seo.description,
  path: service.href,
});

export default function WebsiteDevelopmentPage() {
  return <ServiceDetailView service={service} />;
}
