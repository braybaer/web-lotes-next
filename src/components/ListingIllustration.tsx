import type { IllustrationVariant } from "@/data/listings";

interface Props {
  variant: IllustrationVariant;
  className?: string;
}

const BACKGROUNDS: Record<IllustrationVariant, string> = {
  suv: "from-slate-800 via-slate-700 to-sky-900",
  pickup: "from-zinc-800 via-slate-800 to-amber-900",
  sedan: "from-slate-900 via-indigo-950 to-blue-900",
  "lote-campestre": "from-emerald-900 via-teal-800 to-sky-800",
  "lote-urbano": "from-sky-900 via-slate-800 to-emerald-900",
  "lote-comercial": "from-slate-800 via-blue-950 to-cyan-900",
};

export function ListingIllustration({ variant, className = "" }: Props) {
  const isLot = variant.startsWith("lote");

  return (
    <div
      className={`relative w-full h-full bg-gradient-to-br ${BACKGROUNDS[variant]} flex items-center justify-center overflow-hidden ${className}`}
    >
      {/* Subtle decorative grid */}
      <div
        className="absolute inset-0 opacity-15"
        style={{
          backgroundImage:
            "radial-gradient(circle at 1px 1px, rgba(255,255,255,0.45) 1px, transparent 0)",
          backgroundSize: "18px 18px",
        }}
      />

      {isLot ? (
        <svg
          viewBox="0 0 320 180"
          className="w-4/5 h-4/5 drop-shadow-lg"
          fill="none"
          aria-hidden="true"
        >
          {/* Sky sun */}
          <circle cx="260" cy="42" r="18" fill="#FDE047" fillOpacity="0.85" />
          {/* Mountains / horizon */}
          <path
            d="M10 125 L85 65 L145 105 L215 55 L310 125 Z"
            fill="#0F172A"
            fillOpacity="0.35"
          />
          {/* Plot / Land parcel */}
          <polygon
            points="55,148 115,96 265,96 295,148"
            fill="#22C55E"
            fillOpacity="0.28"
            stroke="#4ADE80"
            strokeWidth="2.5"
            strokeDasharray="6 4"
          />
          {/* Corner pins */}
          <circle cx="55" cy="148" r="5" fill="#4ADE80" />
          <circle cx="115" cy="96" r="5" fill="#4ADE80" />
          <circle cx="265" cy="96" r="5" fill="#4ADE80" />
          <circle cx="295" cy="148" r="5" fill="#4ADE80" />
          {/* Trees / Marker */}
          <circle cx="100" cy="120" r="12" fill="#16A34A" />
          <rect x="98" y="128" width="4" height="10" fill="#78350F" />
          {/* Location Pin */}
          <path
            d="M182 72 C171 72 162 81 162 92 C162 106 182 124 182 124 C182 124 202 106 202 92 C202 81 193 72 182 72 Z"
            fill="#38BDF8"
            stroke="#FFFFFF"
            strokeWidth="2"
          />
          <circle cx="182" cy="92" r="6" fill="#FFFFFF" />
        </svg>
      ) : (
        <svg
          viewBox="0 0 320 180"
          className="w-4/5 h-4/5 drop-shadow-xl"
          fill="none"
          aria-hidden="true"
        >
          {/* Ground shadow */}
          <ellipse cx="160" cy="142" rx="112" ry="10" fill="#000000" fillOpacity="0.45" />
          {/* Car silhouette */}
          {variant === "pickup" ? (
            <path
              d="M48 118 L54 88 L112 84 L140 58 L205 58 L220 84 L268 88 L274 118 Z"
              fill="#F8FAFC"
              fillOpacity="0.92"
            />
          ) : variant === "suv" ? (
            <path
              d="M46 118 L54 84 L88 56 L210 56 L246 82 L274 90 L276 118 Z"
              fill="#F8FAFC"
              fillOpacity="0.92"
            />
          ) : (
            <path
              d="M42 118 L54 90 L102 62 L204 62 L250 86 L276 96 L278 118 Z"
              fill="#F8FAFC"
              fillOpacity="0.92"
            />
          )}
          {/* Windows */}
          <path
            d="M104 66 L198 66 L228 86 L92 86 Z"
            fill="#0F172A"
            fillOpacity="0.8"
          />
          {/* Headlight & Taillight */}
          <rect x="264" y="96" width="12" height="7" rx="3" fill="#38BDF8" />
          <rect x="46" y="96" width="10" height="7" rx="3" fill="#EF4444" />
          {/* Wheels */}
          <circle cx="96" cy="122" r="20" fill="#0F172A" stroke="#CBD5E1" strokeWidth="4" />
          <circle cx="96" cy="122" r="7" fill="#94A3B8" />
          <circle cx="226" cy="122" r="20" fill="#0F172A" stroke="#CBD5E1" strokeWidth="4" />
          <circle cx="226" cy="122" r="7" fill="#94A3B8" />
        </svg>
      )}
    </div>
  );
}
