import { cacheLife } from "next/cache";
import { SiteFooterClient } from "./SiteFooterClient";

async function FooterYear() {
  "use cache";
  cacheLife("days");
  return <>{new Date().getFullYear()}</>;
}

export function SiteFooter() {
  return <SiteFooterClient yearNode={<FooterYear />} />;
}
