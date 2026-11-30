import { ImageResponse } from "next/og";

import { site } from "@/content/site";

export const alt = site.meta.ogAlt;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#000000",
          color: "#f5f5f0",
          padding: "72px",
        }}
      >
        <div
          style={{
            display: "flex",
            fontSize: 22,
            letterSpacing: 3,
            textTransform: "uppercase",
            color: "#a8a8a2",
          }}
        >
          {`${site.meta.siteName} · Bogotá`}
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 64, lineHeight: 1.05, letterSpacing: -1.5, maxWidth: 980 }}>
            {site.meta.ogTitle}
          </div>
          <div style={{ marginTop: 24, fontSize: 28, lineHeight: 1.35, color: "#c8c8c2", maxWidth: 900 }}>
            {site.meta.ogDescription}
          </div>
        </div>
      </div>
    ),
    { ...size },
  );
}
