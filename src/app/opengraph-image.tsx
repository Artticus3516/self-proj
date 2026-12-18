import { ImageResponse } from "next/og";

export const alt =
  "Figit — Zero Friction. Infinite Scale. B2B Software, Cloud & Figit Table QR Ordering";
export const size = {
  width: 1200,
  height: 630,
};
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
          padding: "64px 72px",
          background: "linear-gradient(135deg, #09090b 0%, #111827 55%, #1e1b4b 100%)",
          color: "#f8fafc",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
            <div
              style={{
                width: "44px",
                height: "44px",
                borderRadius: "10px",
                border: "2px solid #6366f1",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: "24px",
                fontWeight: 800,
                color: "#a5b4fc",
              }}
            >
              F
            </div>
            <span style={{ fontSize: "30px", fontWeight: 700, letterSpacing: "-0.02em" }}>
              Figit
            </span>
          </div>
          <div
            style={{
              padding: "10px 20px",
              borderRadius: "999px",
              border: "1px solid rgba(165, 180, 252, 0.35)",
              background: "rgba(99, 102, 241, 0.16)",
              color: "#c7d2fe",
              fontSize: "18px",
              fontWeight: 600,
            }}
          >
            Founded 2026 · Global B2B
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
          <div
            style={{
              fontSize: "62px",
              fontWeight: 800,
              lineHeight: 1.08,
              letterSpacing: "-0.03em",
            }}
          >
            Zero Friction. Infinite Scale.
          </div>
          <div
            style={{
              fontSize: "28px",
              lineHeight: 1.38,
              color: "#cbd5e1",
              maxWidth: "980px",
            }}
          >
            Enterprise SaaS Engineering, IaaS Cloud Architecture, Custom Web Apps,
            Automation &amp; Figit Table QR Code Ordering for Restaurants.
          </div>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderTop: "1px solid rgba(148, 163, 184, 0.25)",
            paddingTop: "24px",
            fontSize: "20px",
            color: "#94a3b8",
          }}
        >
          <span>Figit Table · IaaS · SaaS · Web · Automation · MVP · SEO</span>
          <span style={{ color: "#a5b4fc", fontWeight: 600 }}>figit.co.in</span>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
