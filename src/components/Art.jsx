import { useState } from "react";
import { Truck, Lightbulb, Shield, Wind, Layers, Thermometer, PanelTop, Cog, Settings, Cable, BedDouble, CircleDot, Wrench } from "lucide-react";

export const ICONS = {
  "freightliner-parts": Truck, headlights: Lightbulb, bumpers: Shield, fenders: Layers, fairings: Wind,
  radiators: Thermometer, "cascadia-windshields": PanelTop, "engine-parts": Cog, transmission: Settings,
  "custom-hydraulic-hoses": Cable, "truck-bunks": BedDouble, tires: CircleDot, axles: Wrench,"freightliner-headlights": Lightbulb,
};
export const CatIcon = ({ slug, className = "h-8 w-8" }) => {
  const I = ICONS[slug] || Truck;
  return <I className={className} strokeWidth={1.75} aria-hidden />;
};

/** Shows a real photo if the file exists; otherwise the fallback. */
export function Photo({ src, alt = "", className, children = null }) {
  const [ok, setOk] = useState(Boolean(src));
  return ok ? <img src={src} alt={alt} className={className} onError={() => setOk(false)} loading="lazy" /> : children;
}

const Wheel = ({ cx, cy }) => (
  <g>
    <circle cx={cx} cy={cy} r="34" fill="#0a0a0b" />
    <circle cx={cx} cy={cy} r="22" fill="#2b2f36" />
    <circle cx={cx} cy={cy} r="12" fill="#c9ced5" />
    <circle cx={cx} cy={cy} r="5" fill="#f2a21d" />
  </g>
);

/** Illustration of a heavy semi truck, drawn in the brand colors. */
export function TruckArt({ className = "", label = true }) {
  return (
    <svg viewBox="0 0 900 320" className={className} role="img" aria-label="Heavy-duty semi truck and trailer" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="steel" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#e4e8ec" /><stop offset="1" stopColor="#8d949d" />
        </linearGradient>
        <linearGradient id="cab" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#3a3f47" /><stop offset="1" stopColor="#131518" />
        </linearGradient>
        <linearGradient id="glass" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#7e8ea0" /><stop offset="1" stopColor="#2a323c" />
        </linearGradient>
      </defs>
      {/* trailer */}
      <rect x="338" y="56" width="552" height="170" rx="6" fill="url(#steel)" />
      {Array.from({ length: 10 }).map((_, i) => (
        <line key={i} x1={372 + i * 52} y1="62" x2={372 + i * 52} y2="220" stroke="#5c636d" strokeOpacity=".35" strokeWidth="3" />
      ))}
      <rect x="338" y="196" width="552" height="30" fill="#2b2f36" opacity=".55" />
      {label && (
        <>
          <polygon points="590,82 548,142 578,142 562,190 614,122 582,122" fill="#f2a21d" />
          <text x="636" y="150" fontFamily="'Barlow Condensed',Impact,sans-serif" fontWeight="800" fontSize="44" fill="#14110a" letterSpacing="2">LAST MINUTE</text>
        </>
      )}
      {/* chassis */}
      <rect x="100" y="222" width="790" height="16" fill="#0f1012" />
      {/* hood + grille */}
      <rect x="130" y="150" width="120" height="78" rx="8" fill="url(#cab)" />
      <rect x="104" y="146" width="34" height="86" rx="4" fill="url(#steel)" />
      {[0, 1, 2, 3, 4].map((i) => <line key={i} x1="110" x2="132" y1={156 + i * 16} y2={156 + i * 16} stroke="#2b2f36" strokeWidth="4" />)}
      <circle cx="118" cy="138" r="7" fill="#ffbe4a" />
      <rect x="92" y="226" width="64" height="12" rx="4" fill="url(#steel)" />
      {/* cab */}
      <path d="M244 230V104q0-26 26-26h54v152z" fill="url(#cab)" />
      <path d="M256 104h60v52h-60z" fill="url(#glass)" />
      <rect x="244" y="170" width="80" height="6" fill="#f2a21d" />
      {/* stacks + tank */}
      <rect x="232" y="30" width="11" height="124" rx="3" fill="url(#steel)" />
      <rect x="250" y="44" width="9" height="110" rx="3" fill="url(#steel)" />
      <rect x="258" y="192" width="64" height="30" rx="15" fill="url(#steel)" />
      <Wheel cx="176" cy="248" /><Wheel cx="296" cy="248" />
      <Wheel cx="690" cy="252" /><Wheel cx="770" cy="252" /><Wheel cx="850" cy="252" />
      <line x1="40" y1="288" x2="860" y2="288" stroke="#f2a21d" strokeWidth="6" strokeDasharray="46 46" />
    </svg>
  );
}

/** Product / category visual: real photo if provided, else branded illustration with icon. */
export function Visual({ image, slug, className = "" }) {
  // Uses the product photo if set, otherwise public/images/<category-slug>.jpg if it exists, otherwise the illustration.
  const src = image || `${import.meta.env.BASE_URL}images/${slug}.jpg`;
  return (
    <div className={`relative flex items-center justify-center overflow-hidden bg-gradient-to-br from-soft to-card ${className}`}>
      <Photo src={src} alt="" className="absolute inset-0 h-full w-full object-cover">
        <TruckArt label={false} className="absolute inset-x-0 bottom-0 w-full opacity-[.2]" />
        <div className="relative rounded-full border-2 border-amber bg-card/80 p-5 text-amberdk"><CatIcon slug={slug} className="h-10 w-10" /></div>
      </Photo>
    </div>
  );
}
