import { ImageResponse } from "next/og";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

// iOS home-screen icon (the Ratha wheel-and-tick mark), rendered at build time.
export default function AppleIcon() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", background: "#0f7356" }}>
        <svg viewBox="0 0 512 512" width="180" height="180">
          <g transform="translate(256 256) scale(.86) translate(-256 -256)">
            <circle cx="236" cy="282" r="132" fill="none" stroke="#f8f5ee" strokeWidth="52" />
            <path d="M150 282 L222 352 L408 128" fill="none" stroke="#0f7356" strokeWidth="104" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M150 282 L222 352 L408 128" fill="none" stroke="#f7b52c" strokeWidth="56" strokeLinecap="round" strokeLinejoin="round" />
          </g>
        </svg>
      </div>
    ),
    size,
  );
}
