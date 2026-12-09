import { Link, useParams } from "react-router-dom";
import { findCategory, productsFor, waLink } from "../data.js";
import { btnSolid } from "../components/ui.js";
import ProductCard from "../components/ProductCard.jsx";
import { CatIcon, Photo, photoFor } from "../components/Art.jsx";

export default function Category() {
  const { slug } = useParams();
  const found = findCategory(slug);
  if (!found)
    return (
      <div className="mx-auto max-w-6xl px-5 py-20">
        <h1 className="font-display text-4xl font-bold">Category not found</h1>
        <Link className="mt-4 inline-block text-amberdk" to="/">Back to home</Link>
      </div>
    );
  const { cat, parent } = found;
  const items = productsFor(slug);
  const top = parent || cat;
  return (
    <div className="mx-auto max-w-6xl px-5 py-10">
      <p className="mb-3 text-sm text-muted">
        <Link to="/" className="hover:text-amberdk">Home</Link> /{" "}
        {parent && (
          <>
            <Link to={`/category/${parent.slug}`} className="hover:text-amberdk">{parent.name}</Link> /{" "}
          </>
        )}
        <span className="text-slate">{cat.name}</span>
      </p>

      <div className="relative mb-2 overflow-hidden rounded border border-line bg-linear-to-r from-soft to-card p-6 sm:p-8">
        <Photo
          src={photoFor(cat.slug, cat.image)}
          loading="eager"
          className="pointer-events-none absolute inset-y-0 right-0 hidden h-full w-2/5 object-cover mask-[linear-gradient(to_right,transparent,black_45%)] sm:block"
        />
        <div className="relative flex items-center gap-4">
          <span className="rounded-full border-2 border-amber p-3 text-amberdk">
            <CatIcon slug={slug} className="h-8 w-8" />
          </span>
          <div>
            <h1 className="font-display text-4xl font-extrabold uppercase sm:text-5xl">{cat.name}</h1>
            {cat.blurb && <p className="mt-1 max-w-xl text-slate">{cat.blurb}</p>}
          </div>
        </div>
      </div>

      {top.children && (
        <div className="mt-5 flex flex-wrap gap-3">
          {top.children.map((c) => (
            <Link
              key={c.slug}
              to={`/category/${c.slug}`}
              className={`rounded-full border px-4 py-2 font-semibold ${
                c.slug === slug
                  ? "border-amber bg-amber text-ink"
                  : "border-slate/50 hover:border-amber hover:text-amberdk"
              }`}
            >
              {c.name}
            </Link>
          ))}
        </div>
      )}

      {items.length ? (
        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {items.map((p) => (
            <ProductCard key={p.id} p={p} />
          ))}
        </div>
      ) : (
        <p className="mt-8 text-slate">No parts listed here yet.</p>
      )}

      <div className="mt-10 rounded border border-line bg-card p-6">
        <h2 className="font-display text-2xl font-bold">Don’t see your part?</h2>
        <p className="mb-4 text-slate">Tell us what you need and we’ll source it.</p>
        <a className={btnSolid} target="_blank" rel="noopener noreferrer" href={waLink(`Hi, I'm looking for: ${cat.name}`)}>
          Ask on WhatsApp
        </a>
      </div>
    </div>
  );
}