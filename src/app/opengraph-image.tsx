import { ImageResponse } from "next/og";

export const alt = "Old Tools retro browser games";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", background: "#1B1464", border: "24px solid #FFD23F", color: "#3CE0D0", fontSize: 110 }}>
        <div>OLD TOOLS</div>
        <div style={{ fontSize: 44, color: "#F5F3FF" }}>Retro-style browser games</div>
      </div>
    ),
    size,
  );
}
