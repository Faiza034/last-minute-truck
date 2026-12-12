import { useEffect, useState } from "react";
import { Link, Outlet, useLocation, useNavigate } from "react-router-dom";
import {
  Menu,
  X,
  Search,
  Phone,
  MapPin,
  Home,
  MessageCircle,
  ChevronDown,
  Mail,
} from "lucide-react";
import { BUSINESS, TREE, waLink } from "../data.js";
import { CatIcon } from "./Art.jsx";

export default function Layout() {
  const nav = useNavigate();
  const { pathname } = useLocation();
  const [q, setQ] = useState("");
  const [open, setOpen] = useState(false);
  const [shopOpen, setShopOpen] = useState(true);
  const [subOpen, setSubOpen] = useState(null);

  // New page: scroll to top and close the drawer
  useEffect(() => {
    window.scrollTo(0, 0);
    setOpen(false);
  }, [pathname]);

  // Esc closes the drawer
  useEffect(() => {
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  // Stop the page behind from scrolling while the drawer is open
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const close = () => setOpen(false);
  const go = (e) => {
    e.preventDefault();
    if (q.trim()) nav(`/search?q=${encodeURIComponent(q.trim())}`);
  };

  const row = (active) =>
    `flex items-center gap-3 rounded px-3 py-2.5 font-medium transition-colors hover:bg-white/10 ${
      active ? "text-amber" : "text-white"
    }`;

  return (
    <>
      {/* TOP BAR */}
      <header className="sticky top-0 z-40 border-b-2 border-amber bg-black text-white shadow-lg">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center gap-x-4 gap-y-2 px-4 py-2 sm:px-5">
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setOpen(true)}
              aria-label="Open menu"
              aria-expanded={open}
              className="flex h-11 w-11 items-center justify-center rounded text-white transition-colors hover:bg-amber hover:text-ink"
            >
              <Menu size={26} />
            </button>
            <Link to="/" aria-label={`${BUSINESS.name} home`}>
              <img
                src={`${import.meta.env.BASE_URL}logo.jpg`}
                alt={`${BUSINESS.name} logo`}
                className="h-14 w-auto sm:h-16"
              />
            </Link>
          </div>

          {/* Phone icon (mobile, right of row 1) */}
          <a
            href={`tel:${BUSINESS.phoneTel}`}
            aria-label="Call us"
            className="ml-auto flex h-11 w-11 items-center justify-center rounded bg-amber text-ink md:hidden"
          >
            <Phone size={20} />
          </a>

          {/* Search */}
          <form
            onSubmit={go}
            role="search"
            className="order-last flex min-w-0 basis-full rounded-full border-2 border-steel bg-charcoal pl-4 pr-1 focus-within:border-amber md:order-0 md:basis-auto md:flex-1"
          >
            <input
              value={q}
              onChange={(e) => setQ(e.target.value)}
              aria-label="Search for a part"
              placeholder="Search part name or truck model"
              className="min-w-0 flex-1 bg-transparent py-2.5 text-white outline-none placeholder:text-steel/70"
            />
            <button
              aria-label="Search"
              className="my-1 flex h-9 w-9 items-center justify-center rounded-full bg-amber text-ink transition-colors hover:bg-amber2"
            >
              <Search size={18} />
            </button>
          </form>

          {/* Call details (desktop, right corner) */}
          <div className="hidden items-center gap-3 md:flex">
            <div className="text-right leading-tight">
              <span className="block text-xs text-steel">Call for parts</span>
              <a
                className="block font-display text-xl font-bold hover:text-amber"
                href={`tel:${BUSINESS.phoneTel}`}
              >
                {BUSINESS.phoneDisplay}
              </a>
            </div>
            <a
              href={`tel:${BUSINESS.phoneTel}`}
              className="inline-flex items-center gap-2 rounded-sm bg-amber px-4 py-2.5 font-display text-lg font-bold text-ink transition-colors hover:bg-amber2"
            >
              <Phone size={18} /> Call Now
            </a>
            <a
              href={waLink("Hi, I need a part.")}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="WhatsApp us"
              className="hidden h-11 w-11 items-center justify-center rounded-sm border-2 border-steel text-white transition-colors hover:border-amber hover:text-amber lg:flex"
            >
              <MessageCircle size={20} />
            </a>
          </div>
        </div>
      </header>

      {/* SIDE DRAWER */}
      <div
        className={`fixed inset-0 z-50 transition-[visibility] duration-300 ${open ? "visible" : "invisible"}`}
        aria-hidden={!open}
      >
        <div
          onClick={close}
          className={`absolute inset-0 bg-black/70 transition-opacity duration-300 ${open ? "opacity-100" : "opacity-0"}`}
        />
        <aside
          role="dialog"
          aria-modal="true"
          aria-label="Menu"
          className={`absolute left-0 top-0 flex h-full w-80 max-w-[88%] flex-col bg-charcoal text-white shadow-2xl transition-transform duration-300 ease-out ${
            open ? "translate-x-0" : "-translate-x-full"
          }`}
        >
          <div className="flex items-center justify-between border-b-2 border-amber bg-black px-4 py-3">
            <img
              src={`${import.meta.env.BASE_URL}logo.jpg`}
              alt={BUSINESS.name}
              className="h-14 w-auto"
            />
            <button
              type="button"
              onClick={close}
              aria-label="Close menu"
              className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 transition-colors hover:bg-amber hover:text-ink"
            >
              <X size={20} />
            </button>
          </div>

          <nav aria-label="Menu" className="flex-1 overflow-y-auto px-3 py-4">
            <Link to="/" onClick={close} className={row(pathname === "/")}>
              <Home size={20} className="text-amber" /> Home
            </Link>

            {/* SHOP BY CATEGORY */}
            <button
              type="button"
              onClick={() => setShopOpen(!shopOpen)}
              aria-expanded={shopOpen}
              className="mt-1 flex w-full items-center justify-between rounded px-3 py-2.5 font-medium text-white transition-colors hover:bg-white/10"
            >
              <span>Shop by category</span>
              <ChevronDown
                size={18}
                className={`text-amber transition-transform ${shopOpen ? "rotate-180" : ""}`}
              />
            </button>

            {shopOpen && (
              <ul className="mt-1 space-y-0.5">
                {TREE.map((c) => {
                  const hasKids = c.children?.length > 0;
                  const expanded = subOpen === c.slug;
                  return (
                    <li key={c.slug}>
                      <div className="flex items-center">
                        <Link
                          to={`/category/${c.slug}`}
                          onClick={close}
                          className={`${row(pathname === `/category/${c.slug}`)} flex-1 pl-6`}
                        >
                          <CatIcon slug={c.slug} className="h-5 w-5 text-amber" />
                          {c.name}
                        </Link>
                        {hasKids && (
                          <button
                            type="button"
                            aria-label={`Show ${c.name} sub-categories`}
                            aria-expanded={expanded}
                            onClick={() => setSubOpen(expanded ? null : c.slug)}
                            className="rounded p-2.5 text-steel hover:bg-white/10"
                          >
                            <ChevronDown
                              size={16}
                              className={`transition-transform ${expanded ? "rotate-180" : ""}`}
                            />
                          </button>
                        )}
                      </div>

                      {hasKids && expanded && (
                        <ul className="ml-12 border-l border-white/15">
                          {c.children.map((s) => (
                            <li key={s.slug}>
                              <Link
                                to={`/category/${s.slug}`}
                                onClick={close}
                                className="block px-4 py-2 text-sm text-steel transition-colors hover:text-amber"
                              >
                                {s.name}
                              </Link>
                            </li>
                          ))}
                        </ul>
                      )}
                    </li>
                  );
                })}
              </ul>
            )}

            {/* CONTACT US */}
            <Link
              to="/contact"
              onClick={close}
              className={`mt-1 ${row(pathname === "/contact")}`}
            >
              <Mail size={20} className="text-amber" /> Contact us
            </Link>
          </nav>

          <div className="space-y-2 border-t border-white/10 p-4">
            <a
              href={`tel:${BUSINESS.phoneTel}`}
              className="flex items-center justify-center gap-2 rounded-sm bg-amber py-3 font-display text-xl font-bold text-ink transition-colors hover:bg-amber2"
            >
              <Phone size={20} /> Call {BUSINESS.phoneDisplay}
            </a>
            <a
              href={waLink("Hi, I need a part.")}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 rounded-sm border-2 border-steel py-2.5 font-display text-lg font-bold transition-colors hover:border-amber hover:text-amber"
            >
              <MessageCircle size={20} /> WhatsApp
            </a>
          </div>
        </aside>
      </div>

      <main>
        <Outlet />
      </main>

            <footer className="border-t-2 border-amber bg-black text-sm text-steel">
        <div className="mx-auto grid max-w-6xl gap-8 px-5 py-10 sm:grid-cols-2 lg:grid-cols-3">
          {/* Logo */}
          <div>
            <Link to="/" aria-label={`${BUSINESS.name} home`}>
              <img
                src={`${import.meta.env.BASE_URL}logo.jpg`}
                alt={`${BUSINESS.name} logo`}
                className="h-20 w-auto"
              />
            </Link>
            <p className="mt-3 max-w-xs">
              Heavy-duty truck &amp; trailer parts. Fast shipping, reliable
              parts, on demand.
            </p>
          </div>

          {/* Location */}
          <div>
            <h3 className="mb-3 font-display text-xl font-bold uppercase text-white">
              Location
            </h3>
            <a
              href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(BUSINESS.address)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-start gap-2 hover:text-amber"
            >
              <MapPin size={18} className="mt-0.5 shrink-0 text-amber" />
              {BUSINESS.address}
            </a>
          </div>

          {/* Contact */}
          <div>
            <h3 className="mb-3 font-display text-xl font-bold uppercase text-white">
              Contact
            </h3>
            <a
              href={`tel:${BUSINESS.phoneTel}`}
              className="flex items-center gap-2 font-semibold hover:text-amber"
            >
              <Phone size={18} className="text-amber" />
              {BUSINESS.phoneDisplay}
            </a>
            <a
              href={waLink("Hi, I need a part.")}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-2 flex items-center gap-2 hover:text-amber"
            >
              <MessageCircle size={18} className="text-amber" />
              WhatsApp
            </a>
            <Link
              to="/contact"
              className="mt-2 flex items-center gap-2 hover:text-amber"
            >
              <Mail size={18} className="text-amber" />
              Request a part
            </Link>
          </div>
        </div>

        <div className="border-t border-white/10 py-4 text-center text-xs">
          © 2026 {BUSINESS.name}
        </div>
      </footer>
    </>
  );
}