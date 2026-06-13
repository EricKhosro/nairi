import { ImageResponse } from "next/og";

export const alt = "NAIRÍ — Armenian Wine";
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
          alignItems: "center",
          justifyContent: "center",
          background:
            "radial-gradient(circle at 50% 38%, #3a0d14 0%, #0c0a0a 62%)",
          color: "#ece6db",
        }}
      >
        <div style={{ fontSize: 26, letterSpacing: 14, color: "#c9a24b" }}>
          ARMENIAN WINE
        </div>
        <div
          style={{
            fontSize: 230,
            fontWeight: 700,
            letterSpacing: 6,
            marginTop: 8,
            lineHeight: 1,
          }}
        >
          NAIRÍ
        </div>
        <div
          style={{ width: 120, height: 2, background: "#c9a24b", margin: 30 }}
        />
        <div style={{ fontSize: 34, letterSpacing: 8, color: "#8a8176" }}>
          ARENI NOIR · VAYOTS DZOR
        </div>
      </div>
    ),
    { ...size },
  );
}
