import { Link } from "react-router-dom";
import { Zap, ShieldCheck, Clock, MapPin, Phone } from "lucide-react";
import { BUSINESS, TREE, PRODUCTS } from "../data.js";
import { btnSolid } from "../components/ui.js";
import { CatIcon, Photo, Visual, photoFor } from "../components/Art.jsx";
import ProductCard from "../components/ProductCard.jsx";
import RequestForm from "../components/RequestForm.jsx";
import Faqs from "../components/Faqs.jsx";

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

// Hero photo: hero.jpeg/.jpg first, then trucks-row.jpeg/.jpg
const HERO_PHOTO = [...photoFor("hero"), ...photoFor("trucks-row")];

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
        <div className="pointer-events-none absolute -bottom-24 left-[36%] hidden h-72 w-72 rounded-full border-18 border-amber lg:block" />

        {/* Slanted right panel with the hero photo */}
        <div className="absolute inset-y-0 right-0 hidden w-[58%] overflow-hidden bg-charcoal [clip-path:polygon(20%_0,100%_0,100%_100%,0_100%)] lg:block">
          <Photo
            src={HERO_PHOTO}
            loading="eager"
            className="absolute inset-0 h-full w-full object-cover"
          />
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
              Freightliner parts, engine, transmission, custom hydraulic hoses,
              tires and axles. Tell us the part you need and we’ll find it.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a
                className={`${btnSolid} inline-flex items-center gap-2`}
                href={`tel:${BUSINESS.phoneTel}`}
              >
                <Phone className="h-5 w-5" />
                Call {BUSINESS.phoneDisplay}
              </a>
              <button type="button" onClick={scrollToShop} className={ghostDark}>
                Find parts now
              </button>
            </div>
          </div>

          {/* Mobile: the hero photo under the text */}
          <Photo
            src={HERO_PHOTO}
            loading="eager"
            className="mt-10 aspect-16/10 w-full rounded object-cover lg:hidden"
          />
        </div>
      </section>
      <div className="road-stripe" />

      {/* TRUST */}
      <section className="border-b border-line bg-card">
        <div className="mx-auto grid max-w-6xl gap-6 px-5 py-8 sm:grid-cols-2 lg:grid-cols-4">
          {TRUST.map(({ Icon, title, text }) => (
            <div key={title} className="flex gap-3">
              <span className="mt-1 h-fit rounded-full bg-amber p-2 text-ink">
                <Icon className="h-5 w-5" strokeWidth={2.25} />
              </span>
              <div>
                <h3 className="font-display text-xl font-bold">{title}</h3>
                <p className="text-sm text-slate">{text}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CATEGORIES */}
      <section id="shop" className="mx-auto max-w-6xl scroll-mt-24 px-5 py-16">
        <h2 className="font-display text-4xl font-bold uppercase sm:text-5xl">
          Shop by category
        </h2>
        <p className="mb-8 mt-2 max-w-xl text-muted">
          Start with Freightliner parts or go straight to the system you are
          working on.
        </p>

        {/* Freightliner: big card with its photo fading in on the right */}
        <div className="relative mb-5 overflow-hidden rounded border border-line border-l-8 border-l-amber bg-linear-to-r from-soft to-card p-6 sm:p-8">
          <Photo
            src={photoFor(fl.slug, fl.image)}
            className="pointer-events-none absolute inset-y-0 right-0 hidden h-full w-2/5 object-cover mask-[linear-gradient(to_right,transparent,black_45%)] lg:block"
          />
          <div className="relative">
            <Link
              to={`/category/${fl.slug}`}
              className="inline-flex items-center gap-3 hover:text-amberdk"
            >
              <CatIcon slug={fl.slug} className="h-9 w-9 text-amberdk" />
              <h3 className="font-display text-3xl font-bold">{fl.name}</h3>
            </Link>
            <p className="mb-5 mt-2 max-w-xl text-slate">{fl.blurb}</p>
            <div className="flex flex-wrap gap-3">
              {fl.children.map((c) => (
                <Link
                  key={c.slug}
                  to={`/category/${c.slug}`}
                  className="inline-flex items-center gap-2 rounded-full border border-slate/50 bg-card px-4 py-2 font-semibold hover:border-amber hover:bg-amber hover:text-ink"
                >
                  <CatIcon slug={c.slug} className="h-4 w-4" />
                  {c.name}
                </Link>
              ))}
            </div>
          </div>
        </div>

        {/* Other categories: photo on top, text below */}
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {others.map((c) => (
            <Link
              key={c.slug}
              to={`/category/${c.slug}`}
              className="group overflow-hidden rounded border border-line border-t-4 border-t-amber bg-card transition hover:border-slate/50 hover:border-t-amber2 hover:shadow-lg"
            >
              <div className="overflow-hidden">
                <Visual
                  slug={c.slug}
                  image={c.image}
                  className="aspect-16/10 transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <div className="flex items-start gap-3 p-5">
                <span className="h-fit shrink-0 rounded-full border-2 border-amber p-2 text-amberdk group-hover:bg-amber group-hover:text-ink">
                  <CatIcon slug={c.slug} className="h-5 w-5" />
                </span>
                <div>
                  <h3 className="font-display text-2xl font-bold leading-tight">{c.name}</h3>
                  <p className="mt-1 text-sm text-muted">{c.blurb}</p>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* FEATURED */}
      <section className="mx-auto max-w-6xl px-5 pb-16">
        <h2 className="mb-6 font-display text-4xl font-bold uppercase">Featured parts</h2>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {PRODUCTS.slice(0, 4).map((p) => (
            <ProductCard key={p.id} p={p} />
          ))}
        </div>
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
          <div>
            <h2 className="font-display text-4xl font-extrabold uppercase">Truck down? Call us now.</h2>
            <p className="font-semibold">Phone or WhatsApp: tell us the part and your truck.</p>
          </div>
          <a
            href={`tel:${BUSINESS.phoneTel}`}
            className="rounded-sm bg-ink px-7 py-3 font-display text-3xl font-extrabold text-amber hover:bg-charcoal"
          >
            {BUSINESS.phoneDisplay}
          </a>
        </div>
      </section>

      <Faqs />
      {/* REQUEST A PART BUTTON */}
      <section className="pb-16 text-center">
        <p className="mb-4 font-display text-2xl font-bold">
          Can’t find your part?
        </p>
        <Link
          to="/contact"
          className="inline-block rounded-sm bg-amber px-8 py-3 font-display text-2xl font-bold text-ink transition-colors hover:bg-amber2"
        >
          Request a part
        </Link>
      </section>
    </>
  );
}