"use client";

import { usePathname } from "next/navigation";

function getPageTheme(pathname: string): string {
  if (pathname === "/services" || pathname.startsWith("/services/website-development")) {
    return "web";
  }
  if (pathname.startsWith("/services/mobile-app-development")) {
    return "mobile";
  }
  if (pathname.startsWith("/services/digital-marketing")) {
    return "marketing";
  }
  if (pathname.startsWith("/services/seo")) {
    return "seo";
  }
  if (pathname.startsWith("/pricing")) {
    return "plans";
  }
  if (pathname.startsWith("/faq")) {
    return "faq";
  }
  return "studio";
}

export function PageTransitionShell({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const pageTheme = getPageTheme(pathname);

  return (
    <div
      key={pathname}
      data-page-theme={pageTheme}
      className="page-route-enter flex-1"
    >
      {children}
    </div>
  );
}
