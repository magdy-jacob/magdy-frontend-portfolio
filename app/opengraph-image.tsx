import { ImageResponse } from "next/og";

export const alt = "Magdy Jacob | Frontend Developer";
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
          justifyContent: "space-between",
          background: "#111210",
          color: "#faf7f2",
          padding: 72,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", fontSize: 34, color: "#ff5b13" }}>
          MJ · Portfolio
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ display: "flex", fontSize: 108, fontWeight: 800, lineHeight: 1.05 }}>
            Magdy Jacob
          </div>
          <div style={{ display: "flex", fontSize: 54, color: "#ff5b13", marginTop: 16 }}>
            Frontend Developer
          </div>
          <div style={{ display: "flex", fontSize: 32, color: "#b9b6ae", marginTop: 28 }}>
            React · Next.js · TypeScript · Tailwind
          </div>
        </div>
        <div style={{ display: "flex", fontSize: 30, color: "#b9b6ae" }}>
          18+ live websites · Alexandria, Egypt
        </div>
      </div>
    ),
    { ...size }
  );
}
