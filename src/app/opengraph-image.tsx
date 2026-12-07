import { ImageResponse } from "next/og";
import { siteConfig } from "@/content/site";

export const alt = `${siteConfig.brandName} — Websites, Mobile Apps, SEO & Digital Marketing`;
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          height: "100%",
          width: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: "#0A1311",
          color: "#E6EFEC",
          padding: "64px",
          border: "12px solid #121D1A",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
            <div
              style={{
                width: "52px",
                height: "52px",
                borderRadius: "12px",
                backgroundColor: "#5DCAA5",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: "26px",
                fontWeight: 800,
                color: "#071914",
              }}
            >
              P.
            </div>
            <div style={{ display: "flex", flexDirection: "column" }}>
              <span style={{ fontSize: "24px", fontWeight: 700 }}>
                {siteConfig.brandName}
              </span>
              <span style={{ fontSize: "16px", color: "#9FB2AB" }}>
                {siteConfig.roleTitle}
              </span>
            </div>
          </div>

          <div
            style={{
              padding: "8px 18px",
              borderRadius: "999px",
              border: "1px solid #223530",
              backgroundColor: "#121D1A",
              color: "#5DCAA5",
              fontSize: "16px",
              fontWeight: 600,
            }}
          >
            IT Solutions
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
          <div
            style={{
              fontSize: "52px",
              fontWeight: 800,
              lineHeight: 1.15,
              maxWidth: "980px",
            }}
          >
            Websites, apps and digital marketing for growing businesses
          </div>
          <div style={{ fontSize: "24px", color: "#9FB2AB", maxWidth: "900px" }}>
            Clear features, full domain &amp; code ownership, and direct support.
          </div>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "24px",
            borderTop: "1px solid #223530",
            paddingTop: "24px",
            fontSize: "18px",
            color: "#9FB2AB",
          }}
        >
          <span style={{ color: "#5DCAA5", fontWeight: 700 }}>
            Static, Business &amp; E-commerce Sites
          </span>
          <span>•</span>
          <span>Android &amp; iOS Apps</span>
          <span>•</span>
          <span>Local &amp; Growth SEO</span>
          <span>•</span>
          <span>Meta &amp; Google Ads</span>
        </div>
      </div>
    ),
    { ...size }
  );
}
