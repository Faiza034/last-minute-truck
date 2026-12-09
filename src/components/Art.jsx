import { useState, useEffect } from "react";
import { Truck, Lightbulb, Shield, Wind, Layers, Thermometer, PanelTop, Cog, Settings, Cable, BedDouble, CircleDot, Wrench } from "lucide-react";

export const ICONS = {
  "freightliner-parts": Truck, headlights: Lightbulb, "freightliner-headlights": Lightbulb, bumpers: Shield, fenders: Layers, fairings: Wind,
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