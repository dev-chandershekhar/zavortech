import { ImageResponse } from "next/og";

export const alt = "ZavorTech: software built for companies and agencies";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: 80,
          background: "linear-gradient(135deg, #0c0a09 0%, #3b1d08 100%)",
          color: "#ffffff",
        }}
      >
        <div style={{ display: "flex", fontSize: 36, color: "#fbbf24", fontWeight: 700 }}>{"{ } ZavorTech"}</div>
        <div style={{ display: "flex", marginTop: 32, fontSize: 76, fontWeight: 800, lineHeight: 1.05 }}>
          Software built for companies and agencies.
        </div>
        <div style={{ display: "flex", marginTop: 32, fontSize: 30, color: "#a8a29e" }}>
          Web, mobile, APIs and AI. Shipped by senior engineers.
        </div>
      </div>
    ),
    size,
  );
}
