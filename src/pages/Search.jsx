import { useSearchParams } from "react-router-dom";
import { searchProducts, waLink } from "../data.js";
import { btnSolid } from "../components/ui.js";
import ProductCard from "../components/ProductCard.jsx";

export default function Search() {
  const [sp] = useSearchParams();
  const q = sp.get("q") || "";
  const items = searchProducts(q);
  return (
    <div className="mx-auto max-w-6xl px-5 py-10">
      <h1 className="font-display text-4xl font-extrabold uppercase">Results for “{q}”</h1>
      {items.length ? (
        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">{items.map((p) => <ProductCard key={p.id} p={p} />)}</div>
      ) : (
        <div className="mt-6 rounded border border-line bg-card p-6">
          <p className="mb-4 text-slate">No listed part matches that yet. We can still source it.</p>
          <a className={btnSolid} target="_blank" rel="noopener noreferrer" href={waLink(`Hi, I'm looking for: ${q}`)}>Ask on WhatsApp</a>
        </div>
      )}
    </div>
  );
}
