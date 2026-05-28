import { ImageResponse } from "next/og";

export const runtime = "edge";
export const alt = "Vinicius Andrade — Full Stack Developer · Data & BI";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function Image() {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        backgroundColor: "#0c0c0e",
        padding: "60px",
      }}
    >
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: "16px",
        }}
      >
        <div
          style={{
            fontSize: "72px",
            fontWeight: 700,
            color: "#e8e8ed",
            fontFamily: "monospace",
            letterSpacing: "-2px",
          }}
        >
          Vinicius Andrade
        </div>
        <div
          style={{
            fontSize: "28px",
            color: "#2dd4bf",
            fontFamily: "monospace",
          }}
        >
          {"// Full Stack Developer · Data & BI"}
        </div>
        <div
          style={{
            fontSize: "18px",
            color: "#6b7280",
            marginTop: "24px",
          }}
        >
          viniandrade.dev
        </div>
      </div>
    </div>,
    { ...size },
  );
}
