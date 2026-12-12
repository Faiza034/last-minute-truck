import { Phone, MessageCircle } from "lucide-react";
import { BUSINESS, waLink } from "../data.js";
import { btnSolid } from "../components/ui.js";
import RequestForm from "../components/RequestForm.jsx";

export default function Contact() {
  return (
    <>
      {/* PAGE HEADER */}
      <section className="bg-black text-white">
        <div className="mx-auto max-w-6xl px-5 py-12 lg:py-16">
          <p className="font-display text-xl font-bold text-amber">Get in touch</p>
          <h1 className="mt-1 font-display text-5xl font-extrabold uppercase sm:text-6xl">
            Contact us
          </h1>
          <p className="mt-4 max-w-xl text-lg text-steel">
            Tell us the part and your truck. We will confirm the fit and reply
            with availability and price.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <a
              href={`tel:${BUSINESS.phoneTel}`}
              className={`${btnSolid} inline-flex items-center gap-2`}
            >
              <Phone className="h-5 w-5" /> Call {BUSINESS.phoneDisplay}
            </a>
            <a
              href={waLink("Hi, I need a part.")}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-sm border-2 border-steel px-6 py-3 font-display text-lg font-bold text-white transition-colors hover:border-amber hover:bg-amber/15"
            >
              <MessageCircle className="h-5 w-5" /> WhatsApp
            </a>
          </div>
        </div>
      </section>
      <div className="road-stripe" />

      {/* FORM + ADDRESS + MAP */}
      <RequestForm />
    </>
  );
}