import { ImageResponse } from "next/og";
import { profile } from "@/data/profile";

export const alt = profile.seo.title;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/** Generated social-share image. Replace with a static opengraph-image.png if you prefer. */
export default function OGImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 72,
          background: "#F5F4F0",
          color: "#171717",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 24, letterSpacing: 3, textTransform: "uppercase", color: "#737373" }}>
          <span>{profile.name}</span>
          <span>Portfolio</span>
        </div>
        <div style={{ display: "flex", flexDirection: "column", fontSize: 96, fontWeight: 700, lineHeight: 0.95, letterSpacing: -4 }}>
          <span>Creating content.</span>
          <span>Building brands.</span>
          <span style={{ display: "flex" }}>
            Connecting&nbsp;<span style={{ background: "#C8F560", padding: "0 12px" }}>audiences.</span>
          </span>
        </div>
      </div>
    ),
    size,
  );
}
