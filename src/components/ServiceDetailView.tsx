import type { ServiceItem } from "@/content/services";
import { JsonLd } from "@/components/JsonLd";
import { ServiceDetailContent } from "@/components/ServiceDetailContent";
import { buildBreadcrumbSchema, buildServiceSchema } from "@/lib/seo";

export function ServiceDetailView({ service }: { service: ServiceItem }) {
  return (
    <>
      <JsonLd data={buildServiceSchema(service)} />
      <JsonLd
        data={buildBreadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Services", path: "/services" },
          { name: service.title, path: service.href },
        ])}
      />
      <ServiceDetailContent service={service} />
    </>
  );
}
