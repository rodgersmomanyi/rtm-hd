import { ImageResponse } from "next/og";

/* Product card for /sandglass. The site-wide card describes the author's job;
   this one describes only the product, in its default Spectrum sand colours
   (NG_PALETTES.spectrum in the extension's js/store.js). */
const SPECTRUM = ["#E4572E", "#F2A541", "#17A398", "#5C4B8B"];
const GLASS = "#F6F5F1";

export const alt = "Sandglass — a calendar-driven hourglass by RTM-HD";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function SandglassOGImage() {
  return new ImageResponse(
    (
      <div
        style={{
          background: "#15131F",
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "60px 90px",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ display: "flex", marginBottom: "28px" }}>
            {SPECTRUM.map((c) => (
              <div key={c} style={{ width: "56px", height: "10px", background: c, marginRight: "8px" }} />
            ))}
          </div>
          <div
            style={{
              color: GLASS,
              fontSize: "104px",
              fontWeight: 900,
              letterSpacing: "-0.04em",
              lineHeight: 1,
              marginBottom: "24px",
            }}
          >
            Sandglass
          </div>
          <div style={{ color: "rgba(246,245,241,0.75)", fontSize: "36px", marginBottom: "40px" }}>
            Your calendar, as falling sand.
          </div>
          <div
            style={{
              color: "rgba(246,245,241,0.5)",
              fontSize: "22px",
              fontWeight: 700,
              letterSpacing: "0.08em",
            }}
          >
            CHROME EXTENSION · ANDROID APP · RTMHD.TECH/SANDGLASS
          </div>
        </div>

        <svg width="300" height="450" viewBox="0 0 200 300">
          <defs>
            <clipPath id="upper">
              <path d="M45 20 C45 90 96 120 96 150 L104 150 C104 120 155 90 155 20 Z" />
            </clipPath>
          </defs>
          <path d="M45 20 C45 90 96 120 96 150 L104 150 C104 120 155 90 155 20 Z" fill="rgba(246,245,241,0.07)" />
          <path d="M96 150 C96 180 45 210 45 280 L155 280 C155 210 104 180 104 150 Z" fill="rgba(246,245,241,0.07)" />
          <g clipPath="url(#upper)">
            <path d="M40 80 Q100 104 160 80 L160 102 L40 102 Z" fill={SPECTRUM[0]} />
            <rect x="40" y="101" width="120" height="22" fill={SPECTRUM[1]} />
            <rect x="40" y="122" width="120" height="30" fill={SPECTRUM[2]} />
          </g>
          <rect x="99" y="150" width="2" height="88" fill={SPECTRUM[2]} />
          {/* Lower pile, inside the bulb at these heights */}
          <path d="M47 280 L76 258 L124 258 L153 280 Z" fill={SPECTRUM[3]} />
          <path d="M76 258.5 L100 236 L124 258.5 Z" fill={SPECTRUM[2]} />
          <path
            d="M45 20 C45 90 96 120 96 150 C96 180 45 210 45 280 M155 20 C155 90 104 120 104 150 C104 180 155 210 155 280"
            fill="none"
            stroke={GLASS}
            strokeWidth="3"
            strokeLinecap="round"
          />
          <rect x="30" y="10" width="140" height="10" rx="3" fill={GLASS} />
          <rect x="30" y="280" width="140" height="10" rx="3" fill={GLASS} />
        </svg>
      </div>
    ),
    { ...size }
  );
}
