import { useEffect, useState } from "react";
import { Link, NavLink, Outlet, useLocation, useNavigate } from "react-router-dom";
import { BUSINESS, TREE, waLink } from "../data.js";
import { btnSolid } from "./ui.js";

function ScrollTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

export default function Layout() {
  const nav = useNavigate();
  const [q, setQ] = useState("");
  const go = (e) => {
    e.preventDefault();
    if (q.trim()) nav(`/search?q=${encodeURIComponent(q.trim())}`);
  };
  return (
    <>
      <ScrollTop />
      <div className="bg-amber font-semibold text-ink">
        <div className="mx-auto flex max-w-6xl flex-wrap justify-between gap-x-6 gap-y-1 px-5 py-2 text-sm">
          <span>Need it today? Call or WhatsApp us.</span>
          <a className="font-bold" href={`tel:${BUSINESS.phoneTel}`}>{BUSINESS.phoneDisplay}</a>
        </div>
      </div>

      <header className="bg-black text-white">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center gap-x-5 gap-y-2 px-5 py-2">
          <Link to="/" aria-label={`${BUSINESS.name} home`}>
            <img src={`${import.meta.env.BASE_URL}logo.jpg`} alt={`${BUSINESS.name} logo`} className="h-16 w-auto" />
          </Link>
          <form onSubmit={go} role="search" className="order-last flex min-w-0 basis-full rounded border-2 border-steel bg-charcoal focus-within:border-amber md:order-none md:basis-auto md:flex-1">
            <input value={q} onChange={(e) => setQ(e.target.value)} aria-label="Search for a part"
              placeholder="Search part name or truck model"
              className="min-w-0 flex-1 bg-transparent px-4 py-2.5 text-white outline-none placeholder:text-steel/70" />
            <button className="bg-amber px-5 font-display text-lg font-bold text-ink hover:bg-amber2">Search</button>
          </form>
          <a className={`${btnSolid} ml-auto`} href={waLink("Hi, I need a part.")} target="_blank" rel="noopener noreferrer">WhatsApp</a>
        </div>
        <nav aria-label="Categories" className="border-t border-white/10 bg-charcoal">
          <div className="mx-auto flex max-w-6xl gap-6 overflow-x-auto whitespace-nowrap px-5 py-2.5">
            {TREE.map((c) => (
              <NavLink key={c.slug} to={`/category/${c.slug}`}
                className={({ isActive }) => `font-medium hover:text-amber ${isActive ? "text-amber" : "text-steel"}`}>
                {c.name}
              </NavLink>
            ))}
          </div>
        </nav>
      </header>

      <main><Outlet /></main>

      <footer className="bg-black py-7 text-sm text-steel">
        <div className="mx-auto flex max-w-6xl flex-wrap justify-between gap-3 px-5">
          <span>© 2026 {BUSINESS.name}</span><span>{BUSINESS.address}</span>
        </div>
      </footer>
    </>
  );
}
