import { Link } from "react-router-dom";
import { Zap, ShieldCheck, Clock, MapPin, Phone } from "lucide-react";
import { BUSINESS, TREE, PRODUCTS } from "../data.js";
import { btnSolid } from "../components/ui.js";
import { TruckArt, CatIcon, Photo } from "../components/Art.jsx";
import ProductCard from "../components/ProductCard.jsx";
import RequestForm from "../components/RequestForm.jsx";

const TRUST = [
  { Icon: Zap, title: "Fast shipping", text: "A down truck costs money every hour. We move quickly on every order." },
  { Icon: ShieldCheck, title: "Reliable parts", text: "We confirm the fit with your truck’s details before you buy." },
  { Icon: Clock, title: "On demand", text: "Can’t find it listed? Send the part and we will source it." },
  { Icon: MapPin, title: "Based in Regina, SK", text: "Visit us at 445 Winnipeg St or order by phone and WhatsApp." },
];
const STEPS = [
  { title: "Tell us what you need", text: "Send the part name, your truck’s make, model and year, and a photo if you have one." },
  { title: "We confirm fit and price", text: "We check the part against your truck and reply with availability and a quote." },
  { title: "Get it fast", text: "Pick up in Regina or ask us about shipping to your location." },
];

const ghostDark =
  "inline-block rounded-sm border-2 border-steel px-6 py-3 font-display text-lg font-bold tracking-wide text-white transition-colors hover:border-amber hover:bg-amber/15";

export default function Home() {
  const fl = TREE[0];
  const others = TREE.slice(1);
  const scrollToShop = () =>
    document.getElementById("shop")?.scrollIntoView({ behavior: "smooth" });

  return (
    <>
      {/* HERO */}
      <section className="relative overflow-hidden bg-black text-white">
        {/* Amber ring behind the panel, like the dashed circle in the logo */}
        <div className="pointer-events-none absolute -bottom-24 left-[36%] hidden h-72 w-72 rounded-full border-[18px] border-amber lg:block" />

        {/* Slanted right panel: photo if public/images/hero.jpg exists, otherwise the truck illustration */}
        <div className="absolute inset-y-0 right-0 hidden w-[58%] overflow-hidden bg-charcoal [clip-path:polygon(20%_0,100%_0,100%_100%,0_100%)] lg:block">
          <Photo
            src={`${import.meta.env.BASE_URL}images/hero.jpg`}
            className="absolute inset-0 h-full w-full object-cover"
          >
            <div className="absolute inset-0 flex items-center pl-[20%] pr-6">
              <TruckArt className="w-full drop-shadow-[0_20px_30px_rgba(0,0,0,.7)]" />
            </div>
          </Photo>
        </div>

        <div className="relative mx-auto max-w-6xl px-5 py-14 lg:py-24">
          <div className="max-w-xl lg:max-w-[44%]">
            <p className="font-display text-xl font-bold text-amber sm:text-2xl">
              Heavy-duty truck &amp; trailer parts
            </p>
            <h1 className="mt-2 font-display text-5xl font-extrabold uppercase leading-[1.02] sm:text-6xl">
              Get your truck back on the road, fast.
            </h1>
            <p className="mt-5 text-lg text-steel">
              Freightliner parts, engine, transmission, custom hydraulic hoses, tires and axles. Tell us the part you need and we’ll find it.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a className={`${btnSolid} inline-flex items-center gap-2`} href={`tel:${BUSINESS.phoneTel}`}>
                <Phone className="h-5 w-5" />Call {BUSINESS.phoneDisplay}
              </a>
              <button type="button" onClick={scrollToShop} className={ghostDark}>
                Find parts now
              </button>
            </div>
          </div>

          {/* Mobile: illustration under the text */}
          <TruckArt className="mt-10 w-full lg:hidden" />
        </div>
      </section>
      <div className="road-stripe" />

      {/* TRUST */}
      <section className="border-b border-line bg-card">
        <div className="mx-auto grid max-w-6xl gap-6 px-5 py-8 sm:grid-cols-2 lg:grid-cols-4">
          {TRUST.map(({ Icon, title, text }) => (
            <div key={title} className="flex gap-3">
              <span className="mt-1 h-fit rounded-full bg-amber p-2 text-ink"><Icon className="h-5 w-5" strokeWidth={2.25} /></span>
              <div><h3 className="font-display text-xl font-bold">{title}</h3><p className="text-sm text-slate">{text}</p></div>
            </div>
          ))}
        </div>
      </section>

      {/* CATEGORIES */}
      <section id="shop" className="mx-auto max-w-6xl scroll-mt-24 px-5 py-16">
        <h2 className="font-display text-4xl font-bold uppercase sm:text-5xl">Shop by category</h2>
        <p className="mb-8 mt-2 max-w-xl text-muted">Start with Freightliner parts or go straight to the system you are working on.</p>

        <div className="relative mb-5 overflow-hidden rounded border border-line border-l-8 border-l-amber bg-gradient-to-r from-soft to-card p-6 sm:p-8">
          <TruckArt label={false} className="pointer-events-none absolute -right-16 -top-4 hidden w-[480px] opacity-20 lg:block" />
          <div className="relative">
            <Link to={`/category/${fl.slug}`} className="inline-flex items-center gap-3 hover:text-amberdk">
              <CatIcon slug={fl.slug} className="h-9 w-9 text-amberdk" /><h3 className="font-display text-3xl font-bold">{fl.name}</h3>
            </Link>
            <p className="mb-5 mt-2 max-w-xl text-slate">{fl.blurb}</p>
            <div className="flex flex-wrap gap-3">
              {fl.children.map((c) => (
                <Link key={c.slug} to={`/category/${c.slug}`} className="inline-flex items-center gap-2 rounded-full border border-slate/50 bg-card px-4 py-2 font-semibold hover:border-amber hover:bg-amber hover:text-ink">
                  <CatIcon slug={c.slug} className="h-4 w-4" />{c.name}
                </Link>
              ))}
            </div>
          </div>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {others.map((c) => (
            <Link key={c.slug} to={`/category/${c.slug}`} className="group flex gap-4 rounded border border-line border-t-4 border-t-amber bg-card p-6 transition hover:border-slate/50 hover:border-t-amber2 hover:bg-soft">
              <span className="h-fit rounded-full border-2 border-amber p-3 text-amberdk group-hover:bg-amber group-hover:text-ink"><CatIcon slug={c.slug} /></span>
              <div><h3 className="font-display text-2xl font-bold">{c.name}</h3><p className="mt-1 text-sm text-muted">{c.blurb}</p></div>
            </Link>
          ))}
        </div>
      </section>

      {/* FEATURED */}
      <section className="mx-auto max-w-6xl px-5 pb-16">
        <h2 className="mb-6 font-display text-4xl font-bold uppercase">Featured parts</h2>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">{PRODUCTS.slice(0, 4).map((p) => <ProductCard key={p.id} p={p} />)}</div>
      </section>

      {/* HOW IT WORKS */}
      <section className="border-y border-line bg-card py-16">
        <div className="mx-auto max-w-6xl px-5">
          <h2 className="mb-8 font-display text-4xl font-bold uppercase">How it works</h2>
          <div className="grid gap-6 md:grid-cols-3">
            {STEPS.map((s, i) => (
              <div key={s.title} className="rounded border border-line bg-paper p-6">
                <span className="font-display text-5xl font-extrabold text-amber">{i + 1}</span>
                <h3 className="mt-2 font-display text-2xl font-bold">{s.title}</h3>
                <p className="mt-1 text-slate">{s.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CALL BANNER */}
      <section className="bg-amber text-ink">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-5 py-8">
          <div><h2 className="font-display text-4xl font-extrabold uppercase">Truck down? Call us now.</h2><p className="font-semibold">Phone or WhatsApp: tell us the part and your truck.</p></div>
          <a href={`tel:${BUSINESS.phoneTel}`} className="rounded-sm bg-ink px-7 py-3 font-display text-3xl font-extrabold text-amber hover:bg-charcoal">{BUSINESS.phoneDisplay}</a>
        </div>
      </section>

      <RequestForm />
    </>
  );
}