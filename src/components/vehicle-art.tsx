import type { CategoryId } from "@/lib/data";

// Lightweight SVG illustrations stand in for listing photos in the prototype.
// Production: real photos via Vercel Blob + next/image (AVIF/WebP, responsive).

function Wheel({ cx, cy, r }: { cx: number; cy: number; r: number }) {
  return (
    <g>
      <circle cx={cx} cy={cy} r={r} fill="#1e2228" />
      <circle cx={cx} cy={cy} r={r * 0.55} fill="#9aa3ad" />
      <circle cx={cx} cy={cy} r={r * 0.18} fill="#1e2228" />
    </g>
  );
}

export function VehicleArt({
  category,
  color,
  className,
  label,
}: {
  category: CategoryId;
  color: string;
  className?: string;
  label?: string;
}) {
  const stroke = "rgba(0,0,0,.25)";
  return (
    <svg
      viewBox="0 0 320 180"
      className={className}
      role="img"
      aria-label={label ?? `${category} illustration`}
    >
      <defs>
        <linearGradient id={`bg-${category}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#eef2f7" />
          <stop offset="1" stopColor="#dde4ec" />
        </linearGradient>
      </defs>
      <rect width="320" height="180" fill={`url(#bg-${category})`} />
      <ellipse cx="160" cy="150" rx="120" ry="8" fill="rgba(0,0,0,.12)" />
      {category === "car" && (
        <g>
          <path
            d="M40 128 L48 100 Q54 90 70 88 L104 86 L130 62 Q138 56 150 56 L208 56 Q222 56 232 66 L256 88 L276 92 Q290 96 290 110 L290 128 Z"
            fill={color}
            stroke={stroke}
            strokeWidth="2"
          />
          <path d="M136 66 L150 62 L184 62 L184 86 L112 86 Z" fill="#a9c4dc" opacity=".9" />
          <path d="M192 62 L208 62 Q218 62 226 70 L244 86 L192 86 Z" fill="#a9c4dc" opacity=".9" />
          <rect x="276" y="100" width="12" height="6" rx="2" fill="#ffd66b" />
          <rect x="42" y="104" width="10" height="6" rx="2" fill="#e05252" />
          <Wheel cx={92} cy={130} r={20} />
          <Wheel cx={240} cy={130} r={20} />
        </g>
      )}
      {category === "van" && (
        <g>
          <path
            d="M40 130 L40 62 Q40 50 54 50 L210 50 Q226 50 236 62 L270 96 L286 100 Q292 102 292 112 L292 130 Z"
            fill={color}
            stroke={stroke}
            strokeWidth="2"
          />
          <rect x="56" y="62" width="48" height="26" rx="4" fill="#a9c4dc" />
          <rect x="112" y="62" width="48" height="26" rx="4" fill="#a9c4dc" />
          <path d="M170 62 L212 62 Q222 62 228 70 L248 92 L170 92 Z" fill="#a9c4dc" />
          <Wheel cx={92} cy={132} r={19} />
          <Wheel cx={246} cy={132} r={19} />
        </g>
      )}
      {category === "three-wheeler" && (
        <g>
          <path
            d="M70 128 L70 64 Q70 44 96 42 L190 40 Q214 40 226 60 L250 104 L262 108 L262 128 Z"
            fill={color}
            stroke={stroke}
            strokeWidth="2"
          />
          <path d="M70 52 Q72 30 104 30 L186 30 Q206 30 214 46 L70 52 Z" fill="#2a2f36" />
          <path d="M186 52 L212 52 L236 98 L186 98 Z" fill="#a9c4dc" opacity=".9" />
          <rect x="84" y="62" width="88" height="40" rx="6" fill="#1e2228" opacity=".55" />
          <rect x="250" y="96" width="10" height="8" rx="2" fill="#ffd66b" />
          <Wheel cx={104} cy={132} r={16} />
          <Wheel cx={240} cy={132} r={16} />
        </g>
      )}
      {category === "bike" && (
        <g>
          <Wheel cx={92} cy={124} r={28} />
          <Wheel cx={236} cy={124} r={28} />
          <path d="M92 124 L140 84 L200 84 L236 124" stroke="#3a3f46" strokeWidth="6" fill="none" />
          <path
            d="M118 92 Q124 70 150 68 L206 66 Q222 66 228 78 L214 96 L146 100 Z"
            fill={color}
            stroke={stroke}
            strokeWidth="2"
          />
          <path d="M130 66 Q150 56 186 58 L186 66 L134 70 Z" fill="#1e2228" />
          <path d="M214 70 L232 44 L248 42" stroke="#3a3f46" strokeWidth="5" fill="none" strokeLinecap="round" />
          <circle cx="246" cy="58" r="6" fill="#ffd66b" />
        </g>
      )}
    </svg>
  );
}
