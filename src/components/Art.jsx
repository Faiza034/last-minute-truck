import { useState, useEffect } from "react";
import { Truck, Shield, Wind, Layers, Thermometer, PanelTop, Cog, Settings, Cable, BedDouble, CircleDot, Wrench } from "lucide-react";

/** Custom icon: a truck headlight assembly (housing, turn-signal block, projector lens, LED strip). */
export const HeadlightIcon = ({ className = "h-8 w-8", strokeWidth = 1.75 }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={strokeWidth}
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
    aria-hidden="true"
  >
    <rect x="2" y="5.5" width="20" height="12" rx="3" />
    <rect x="4.5" y="9" width="4" height="5" rx="1" />
    <circle cx="15" cy="12" r="3.5" />
    <circle cx="15" cy="12" r="1.2" />
    <path d="M10.5 7.5H19" />
    <path d="M6 17.5V20M18 17.5V20" />
  </svg>
);

export const ICONS = {
  "freightliner-parts": Truck, headlights: HeadlightIcon, "freightliner-headlights": HeadlightIcon, bumpers: Shield, fenders: Layers, fairings: Wind,
  radiators: Thermometer, "cascadia-windshields": PanelTop, "engine-parts": Cog, transmission: Settings,
  "custom-hydraulic-hoses": Cable, "truck-bunks": BedDouble, tires: CircleDot, axles: Wrench,
};
export const CatIcon = ({ slug, className = "h-8 w-8" }) => {
  const I = ICONS[slug] || Truck;
  return <I className={className} strokeWidth={1.75} aria-hidden />;
};

/**
 * Photo sources for a slug: the given image first, then public/images/<slug>.jpeg, then .jpg.
 */
export const photoFor = (slug, image) => {
  const base = `${import.meta.env.BASE_URL}images/${slug}`;
  return [image, `${base}.jpeg`, `${base}.jpg`];
};

/** Tries each source in order (a string or an array). Shows `children` if none loads. */
export function Photo({ src, alt = "", className, loading = "lazy", children = null }) {
  const list = (Array.isArray(src) ? src : [src]).filter(Boolean);
  const key = list.join("|");
  const [i, setI] = useState(0);
  useEffect(() => {
    setI(0);
  }, [key]);
  const current = list[i];
  if (!current) return children;
  return (
    <img
      key={current}
      src={current}
      alt={alt}
      className={className}
      loading={loading}
      onError={() => setI((n) => n + 1)}
    />
  );
}

/** Product / category visual: the real photo, or a plain panel with the category icon if there is none. */
export function Visual({ image, slug, className = "" }) {
  return (
    <div className={`relative flex items-center justify-center overflow-hidden bg-linear-to-br from-soft to-card ${className}`}>
      <Photo src={photoFor(slug, image)} alt="" className="absolute inset-0 h-full w-full object-cover">
        <div className="relative rounded-full border-2 border-amber bg-card/80 p-5 text-amberdk">
          <CatIcon slug={slug} className="h-10 w-10" />
        </div>
      </Photo>
    </div>
  );
}