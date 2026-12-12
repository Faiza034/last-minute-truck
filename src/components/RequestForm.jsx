import { useState } from "react";
import { BUSINESS, waLink, mapEmbedUrl, mapOpenUrl, mapDirectionsUrl } from "../data.js";
import { btnSolid, btnGhost } from "./ui.js";

export default function RequestForm({ initialPart = "" }) {
  const [f, setF] = useState({ part: initialPart, truck: "", note: "" });
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value });
  const send = () => {
    if (!f.part.trim()) return document.getElementById("part")?.focus();
    window.open(waLink(`Hi, I need a part.\nPart: ${f.part}\nTruck: ${f.truck || "not given"}${f.note ? `\nDetails: ${f.note}` : ""}`), "_blank", "noopener");
  };
  const field = "w-full rounded border border-line bg-paper px-3 py-2.5";
  const label = "mb-1.5 mt-4 block font-semibold";
  return (
    <section id="request" className="mx-auto grid max-w-6xl gap-10 px-5 py-16 md:grid-cols-2">
      <div className="rounded border border-line bg-card p-6">
        <h2 className="font-display text-4xl font-bold uppercase">Request a part</h2>
        <label htmlFor="part" className={label}>Part needed</label>
        <input id="part" className={field} value={f.part} onChange={set("part")} placeholder="e.g. Cascadia windshield" />
        <label htmlFor="truck" className={label}>Truck make, model and year</label>
        <input id="truck" className={field} value={f.truck} onChange={set("truck")} placeholder="e.g. Freightliner Cascadia 2018" />
        <label htmlFor="note" className={label}>Part number or details (optional)</label>
        <textarea id="note" className={`${field} min-h-24`} value={f.note} onChange={set("note")} />
        <button type="button" onClick={send} className={`${btnSolid} mt-5`}>Send on WhatsApp</button>
      </div>
      <div className="text-slate">
        <h2 className="mb-4 font-display text-4xl font-bold uppercase text-ink">Visit or call</h2>
        <p className="mb-4"><strong className="text-ink">Address</strong><br />{BUSINESS.address}</p>
        <p className="mb-4"><strong className="text-ink">Phone and WhatsApp</strong><br /><a href={`tel:${BUSINESS.phoneTel}`}>{BUSINESS.phoneDisplay}</a></p>
        <p className="mb-5">Send the part name, your truck’s year and model, and a photo if you have one. We’ll reply with availability and price.</p>

        <div className="mb-4 overflow-hidden rounded border border-line">
          <iframe
            title={`Map to ${BUSINESS.name}`}
            src={mapEmbedUrl}
            className="h-64 w-full border-0"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            allowFullScreen
          />
        </div>
        <div className="flex flex-wrap gap-3">
          <a className={btnSolid} target="_blank" rel="noopener noreferrer" href={mapDirectionsUrl}>Get directions</a>
          <a className={btnGhost} target="_blank" rel="noopener noreferrer" href={mapOpenUrl}>Open in Google Maps</a>
        </div>
      </div>
    </section>
  );
}