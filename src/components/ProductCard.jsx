import { Link } from "react-router-dom";
import { Visual } from "./Art.jsx";

export default function ProductCard({ p }) {
  return (
    <Link to={`/product/${p.id}`} className="group block overflow-hidden rounded border shadow-sm hover:shadow-md border-line bg-card transition hover:border-amber">
      <Visual image={p.image} slug={p.category} className="aspect-[4/3]" />
      <div className="p-4">
        <h3 className="font-display text-xl font-bold leading-tight group-hover:text-amberdk">{p.title}</h3>
        <p className="mt-1 text-sm text-muted">Fits: {p.fits}</p>
        <p className="mt-3 font-semibold text-amberdk">{p.price || "Call or WhatsApp for a quote"}</p>
      </div>
    </Link>
  );
}
