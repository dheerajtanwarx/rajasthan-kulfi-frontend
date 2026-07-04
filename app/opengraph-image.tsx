import { ImageResponse } from "next/og";
import { site } from "@/lib/site";

export const runtime = "edge";
export const alt = site.name;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OGImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          background:
            "radial-gradient(ellipse at 30% 20%, #fbeecb 0%, #f2d79b 45%, #e4b866 100%)",
          fontFamily: "Georgia, serif",
          padding: 80,
          textAlign: "center",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            width: 120,
            height: 120,
            borderRadius: 999,
            background: "linear-gradient(135deg, #e8b74a, #b5751f)",
            color: "#fff9ef",
            fontSize: 72,
            fontWeight: 700,
            marginBottom: 32,
          }}
        >
          R
        </div>
        <div style={{ fontSize: 34, letterSpacing: 8, color: "#8a5a1e", textTransform: "uppercase" }}>
          Since {site.established}
        </div>
        <div style={{ fontSize: 76, fontWeight: 700, color: "#3d2a14", marginTop: 12 }}>
          Rajasthan Kulfi Bhandar
        </div>
        <div style={{ fontSize: 34, color: "#6b4a24", marginTop: 16 }}>
          60 years of handmade kulfi · {site.city}, {site.state}
        </div>
      </div>
    ),
    { ...size }
  );
}
