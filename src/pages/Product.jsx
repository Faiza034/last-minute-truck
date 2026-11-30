import { Link, useParams } from "react-router-dom";
import { PRODUCTS, BUSINESS, findCategory, waLink } from "../data.js";
import { btnSolid, btnGhost } from "../components/ui.js";
import { Visual } from "../components/Art.jsx";

export default function Product() {
  const { id } = useParams();
  const p = PRODUCTS.find((x) => x.id === id);
  if (!p) return <div className="mx-auto max-w-6xl px-5 py-20"><h1 className="font-display text-4xl font-bold">Part not found</h1><Link className="mt-4 inline-block text-amberdk" to="/">Back to home</Link></div>;
  const { cat, parent } = findCategory(p.category);
  const msg = `Hi, I'm interested in: ${p.title}\nFits: ${p.fits}\nMy truck (make, model, year): `;
  return (
    <div className="mx-auto max-w-6xl px-5 py-10">
      <p className="mb-3 text-sm text-muted">
        <Link to="/" className="hover:text-amberdk">Home</Link> / {parent && <><Link to={`/category/${parent.slug}`} className="hover:text-amberdk">{parent.name}</Link> / </>}
        <Link to={`/category/${cat.slug}`} className="hover:text-amberdk">{cat.name}</Link>
      </p>
      <div className="grid gap-10 md:grid-cols-2">
        <Visual image={p.image} slug={p.category} className="aspect-[4/3] rounded border border-line" />
        <div>
          <h1 className="font-display text-4xl font-extrabold leading-tight sm:text-5xl">{p.title}</h1>
          <p className="mt-3 text-muted">Fits: <span className="text-slate">{p.fits}</span></p>
          <p className="mt-4 text-2xl font-semibold text-amberdk">{p.price || "Call or WhatsApp for a quote"}</p>
          <p className="mt-4 max-w-prose text-slate">{p.desc}</p>
          <div className="mt-7 flex flex-wrap gap-3">
            <a className={btnSolid} target="_blank" rel="noopener noreferrer" href={waLink(msg)}>Request on WhatsApp</a>
            <a className={btnGhost} href={`tel:${BUSINESS.phoneTel}`}>Call {BUSINESS.phoneDisplay}</a>
          </div>
        </div>
      </div>
    </div>
  );
}
