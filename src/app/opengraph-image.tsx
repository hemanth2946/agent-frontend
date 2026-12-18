import { ImageResponse } from "next/og";

export const alt = "[AGENCY NAME] — Independent ad agency";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OgImage() {
  return new ImageResponse(
    <div
      style={{
        background: "#EEE6D9",
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        gap: 0,
      }}
    >
      {/* Decorative side bars */}
      <div
        style={{
          position: "absolute",
          left: 0,
          top: 0,
          width: 8,
          height: "100%",
          background: "#8A5530",
        }}
      />
      <div
        style={{
          position: "absolute",
          right: 0,
          top: 0,
          width: 8,
          height: "100%",
          background: "#8A5530",
        }}
      />

      {/* DRAFT */}
      <div
        style={{
          fontFamily: "Georgia, serif",
          fontSize: 84,
          fontWeight: 900,
          letterSpacing: "0.06em",
          color: "#4E2418",
          lineHeight: 1,
        }}
      >
        [AGENCY NAME]
      </div>

      {/* Tagline */}
      <div
        style={{
          fontFamily: "Georgia, serif",
          fontSize: 28,
          color: "#7A6558",
          marginTop: 12,
          letterSpacing: "0.15em",
        }}
      >
        INDEPENDENT AD AGENCY
      </div>

      {/* Divider */}
      <div
        style={{
          width: 120,
          height: 2,
          background: "#A8968A",
          marginTop: 32,
          marginBottom: 32,
        }}
      />

      {/* Services */}
      <div
        style={{
          fontFamily: "Georgia, serif",
          fontSize: 22,
          color: "#8A5530",
          letterSpacing: "0.1em",
        }}
      >
        Strategy · Creative · Production
      </div>
    </div>,
    { ...size },
  );
}
