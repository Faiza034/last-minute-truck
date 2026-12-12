import { useState } from "react";
import { Plus } from "lucide-react";
import { BUSINESS, waLink } from "../data.js";

const FAQS = [
  {
    q: `Where is ${BUSINESS.name} located?`,
    a: `We are based in Regina, SK. You can visit us at ${BUSINESS.address}, or order by phone and WhatsApp.`,
  },
  {
    q: "How do I order a part?",
    a: "Call or WhatsApp us with the part name, your truck's make, model and year, and a photo if you have one. We confirm the fit, reply with availability and a quote, and arrange pickup or shipping.",
  },
  {
    q: "What kind of parts do you sell?",
    a: "Freightliner Cascadia parts, engine and transmission parts, custom hydraulic hoses, tires and axles for heavy-duty trucks and trailers.",
  },
  {
    q: "I can't find my part on the website. What should I do?",
    a: "Send us the part name and your truck details. If it is not listed, we will source it for you.",
  },
  {
    q: "How do you make sure the part fits my truck?",
    a: "We check the part against your truck's make, model and year before you buy. A photo of the old part or its part number helps us confirm faster.",
  },
  {
    q: "Do you ship, or is it pickup only?",
    a: "You can pick up in Regina, or ask us about shipping to your location. A down truck costs money every hour, so we move quickly on every order.",
  },
  {
    q: "Do you make custom hydraulic hoses?",
    a: "Yes. Tell us the hose length, ends and fittings you need, or bring in the old hose, and we will quote you.",
  },
];

function Item({ q, a, open, onToggle, id }) {
  return (
    <div className="border-b border-line last:border-b-0">
      <h3>
        <button
          type="button"
          onClick={onToggle}
          aria-expanded={open}
          aria-controls={`${id}-panel`}
          id={`${id}-btn`}
          className="flex w-full items-center justify-between gap-4 px-5 py-5 text-left transition-colors hover:bg-soft sm:px-6"
        >
          <span className="font-display text-xl font-bold sm:text-2xl">{q}</span>
          <Plus
            className={`h-6 w-6 shrink-0 text-amberdk transition-transform duration-300 ${
              open ? "rotate-45" : ""
            }`}
          />
        </button>
      </h3>
      <div
        id={`${id}-panel`}
        role="region"
        aria-labelledby={`${id}-btn`}
        className={`grid transition-[grid-template-rows] duration-300 ease-out ${
          open ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
        }`}
      >
        <div className="overflow-hidden">
          <p className="px-5 pb-5 text-slate sm:px-6">{a}</p>
        </div>
      </div>
    </div>
  );
}

export default function Faqs() {
  const [openIdx, setOpenIdx] = useState(null);

  return (
    <section className="mx-auto max-w-4xl px-5 py-16">
      <h2 className="text-center font-display text-4xl font-bold uppercase sm:text-5xl">
        Frequently Asked Questions
      </h2>
      <p className="mx-auto mb-8 mt-2 max-w-xl text-center text-muted">
        Quick answers about ordering, fitment and shipping.
      </p>

      <div className="overflow-hidden rounded border border-line border-t-4 border-t-amber bg-card shadow-sm">
        {FAQS.map((f, i) => (
          <Item
            key={f.q}
            id={`faq-${i}`}
            q={f.q}
            a={f.a}
            open={openIdx === i}
            onToggle={() => setOpenIdx(openIdx === i ? null : i)}
          />
        ))}
      </div>

      <p className="mt-6 text-center text-slate">
        Still have a question?{" "}
        <a
          href={waLink("Hi, I have a question about a part.")}
          target="_blank"
          rel="noopener noreferrer"
          className="font-semibold text-amberdk hover:underline"
        >
          Message us on WhatsApp
        </a>{" "}
        or call{" "}
        <a
          href={`tel:${BUSINESS.phoneTel}`}
          className="font-semibold text-amberdk hover:underline"
        >
          {BUSINESS.phoneDisplay}
        </a>
        .
      </p>
    </section>
  );
}