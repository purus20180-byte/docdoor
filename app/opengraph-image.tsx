import { ImageResponse } from "next/og";

export const alt =
  "Divya Tech Solutions — DocDoor, a free doctor appointment app for Indian clinics";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OpengraphImage() {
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
          background:
            "linear-gradient(135deg, #0d2f20 0%, #1B5E3F 45%, #2E9E6E 100%)",
          color: "#ffffff",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
          <div
            style={{
              width: 64,
              height: 64,
              borderRadius: 18,
              background: "rgba(255,255,255,0.14)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 30,
              fontWeight: 800,
              letterSpacing: -1,
            }}
          >
            DT
          </div>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <span style={{ fontSize: 26, fontWeight: 800, letterSpacing: -0.5 }}>
              Divya Tech Solutions
            </span>
            <span
              style={{
                fontSize: 15,
                letterSpacing: 3,
                textTransform: "uppercase",
                color: "#8ED6B4",
                fontWeight: 700,
              }}
            >
              divyatechsolutions.in
            </span>
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 22 }}>
          <span
            style={{
              fontSize: 17,
              fontWeight: 700,
              letterSpacing: 3,
              textTransform: "uppercase",
              color: "#F0B455",
            }}
          >
            DocDoor · Free on Google Play
          </span>
          <span
            style={{
              fontSize: 66,
              fontWeight: 800,
              lineHeight: 1.08,
              letterSpacing: -2.5,
              maxWidth: 900,
            }}
          >
            Never lose a patient to a missed call again.
          </span>
          <span
            style={{
              fontSize: 25,
              lineHeight: 1.45,
              color: "rgba(255,255,255,0.78)",
              maxWidth: 820,
            }}
          >
            A second, always-open door for every clinic. Patients book online
            24/7 — phone and WhatsApp bookings keep working as usual.
          </span>
        </div>

        <div style={{ display: "flex", gap: 14 }}>
          {["Free for doctors & patients", "No commission", "Built for India"].map(
            (label) => (
              <div
                key={label}
                style={{
                  display: "flex",
                  alignItems: "center",
                  padding: "12px 22px",
                  borderRadius: 999,
                  background: "rgba(255,255,255,0.12)",
                  border: "1px solid rgba(255,255,255,0.18)",
                  fontSize: 19,
                  fontWeight: 600,
                }}
              >
                {label}
              </div>
            ),
          )}
        </div>
      </div>
    ),
    { ...size },
  );
}
