import { ImageResponse } from "next/og";
import { profile } from "@/lib/data";

export const alt = "Vinayak Tripathi | AI and full stack development";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return new ImageResponse(
    <div style={{ display: "flex", flexDirection: "column", justifyContent: "center",
      width: "100%", height: "100%", padding: 80, background: "#0d1117", color: "white",
      border: "20px solid #64df83", fontSize: 44 }}>
      <span style={{ color: "#64df83" }}>PLAYER 01 / VIT CHENNAI</span>
      <span style={{ fontSize: 108, margin: "40px 0" }}>{profile.name}</span>
      <span>{profile.role}</span>
    </div>, size
  );
}
