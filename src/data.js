export const BUSINESS = {
  name: "Last Minute Truck & Trailer Parts",
  phoneDisplay: "437-286-3777",
  phoneTel: "+14372863777",
  whatsapp: "14372863777",
  address: "445 Winnipeg St, Regina, SK",
};

// Category tree. Only "Freightliner parts" has sub-categories.
// Cascadia windshields, Headlights, Tires and Axles are separate top-level categories.
export const TREE = [
  {
    slug: "freightliner-parts",
    name: "Freightliner parts",
    blurb: "Headlights, bumpers, fenders, fairings and radiators for Freightliner trucks.",
    children: [
      { slug: "freightliner-headlights", name: "Headlights" },
      { slug: "bumpers", name: "Bumpers" },
      { slug: "fenders", name: "Fenders" },
      { slug: "fairings", name: "Fairings" },
      { slug: "radiators", name: "Radiators" },
    ],
  },
  { slug: "cascadia-windshields", name: "Freightliner Cascadia windshields & installation", blurb: "Cascadia windshield glass, with installation available." },
  { slug: "engine-parts", name: "Engine parts", blurb: "Engine components for heavy-duty trucks. Give us your engine model and the part, and we will source it." },
  { slug: "custom-hydraulic-hoses", name: "Custom hydraulic hoses", blurb: "Hydraulic hoses made to your length, size and fittings." },
  { slug: "transmission", name: "Transmission", blurb: "Transmission parts and replacements for heavy-duty trucks." },
  { slug: "truck-bunks", name: "Truck bunks", blurb: "Sleeper bunks for long-haul trucks." },
  { slug: "headlights", name: "Headlights", blurb: "Headlights for heavy-duty trucks." },
  { slug: "tires", name: "Tires", blurb: "Truck and trailer tires." },
  { slug: "axles", name: "Axles", blurb: "Axles for trucks and trailers." },
];

export const WHY = [
  { title: "Fast shipping", text: "When a truck is down, every hour costs money. We prioritize quick delivery." },
  { title: "Reliable parts", text: "Parts matched to your truck, so you don’t get the wrong one twice." },
  { title: "On demand", text: "Can’t see it listed? Send us the part and we’ll source it." },
];

/**
 * SAMPLE PRODUCTS: replace with your real inventory.
 * `category` is the slug of the category or sub-category the part belongs to.
 * Leave price empty to show "Call or WhatsApp for a quote".
 */
export const PRODUCTS = [
  { id: "cascadia-headlight", title: "Freightliner Cascadia headlight assembly", category: "freightliner-headlights", fits: "Freightliner Cascadia", price: "", desc: "Replacement headlight assembly. Send us your truck’s year and side (left or right) and we’ll confirm the match." },
  { id: "freightliner-headlight-bulb-kit", title: "Freightliner headlight bulb kit", category: "freightliner-headlights", fits: "Freightliner trucks", price: "", image: "/images/freightliner-headlight-bulb-kit.jpeg", desc: "Replacement bulbs for Freightliner headlights. Tell us your model and year to confirm the bulb type." },
  { id: "freightliner-chrome-bumper", title: "Freightliner front bumper", category: "bumpers", fits: "Freightliner trucks", price: "", desc: "Front bumper to replace a damaged one. Send a photo of your current bumper and your truck’s year." },
  { id: "freightliner-fender", title: "Freightliner fender", category: "fenders", fits: "Freightliner trucks", price: "", desc: "Replacement fender. Tell us the side and truck model." },
  { id: "freightliner-fairing", title: "Freightliner side fairing", category: "fairings", fits: "Freightliner trucks", price: "", desc: "Side fairing panel. Send the truck’s year and model and we’ll check availability." },
  { id: "freightliner-radiator", title: "Freightliner radiator", category: "radiators", fits: "Freightliner trucks", price: "", desc: "Cooling radiator for Freightliner trucks. Include your engine type so we can match it." },
  { id: "cascadia-windshield", title: "Freightliner Cascadia windshield", category: "cascadia-windshields", fits: "Freightliner Cascadia", price: "", desc: "Cascadia windshield glass. Tell us the year so we can match the correct size." },
  { id: "cascadia-windshield-install", title: "Cascadia windshield installation", category: "cascadia-windshields", fits: "Freightliner Cascadia", price: "", desc: "Installation service for a Cascadia windshield. Contact us to book a time." },
  { id: "engine-parts-request", title: "Engine parts", category: "engine-parts", fits: "Most heavy-duty trucks", price: "", desc: "Tell us the engine make, model and the part you need, and we’ll source it." },
  { id: "hydraulic-hose-custom", title: "Custom hydraulic hose", category: "custom-hydraulic-hoses", fits: "Made to order", price: "", desc: "Hose made to your length and fittings. Send the length, diameter and fitting types." },
  { id: "transmission-parts-request", title: "Transmission parts", category: "transmission", fits: "Most heavy-duty trucks", price: "", desc: "Send us your transmission model and the part you need, and we’ll source it." },
  { id: "truck-bunk", title: "Truck sleeper bunk", category: "truck-bunks", fits: "Most sleeper cabs", price: "", desc: "Sleeper bunk for long-haul trucks. Tell us your cab model and the space you have." },
  { id: "truck-headlights", title: "Truck headlights", category: "headlights", fits: "Most heavy-duty trucks", price: "", desc: "Headlights for heavy-duty trucks. Tell us your truck’s make, model and year and we’ll find the match." },
  { id: "truck-tires", title: "Truck and trailer tires", category: "tires", fits: "Trucks and trailers", price: "", desc: "Send us the tire size printed on your sidewall and how many you need." },
  { id: "truck-axles", title: "Truck and trailer axles", category: "axles", fits: "Trucks and trailers", price: "", desc: "Tell us the axle type, make and your truck or trailer model." },
];

export function findCategory(slug) {
  for (const top of TREE) {
    if (top.slug === slug) return { cat: top, parent: null };
    const child = top.children?.find((c) => c.slug === slug);
    if (child) return { cat: child, parent: top };
  }
  return null;
}

export function productsFor(slug) {
  const found = findCategory(slug);
  if (!found) return [];
  const slugs = found.cat.children ? [found.cat.slug, ...found.cat.children.map((c) => c.slug)] : [slug];
  return PRODUCTS.filter((p) => slugs.includes(p.category));
}

export function searchProducts(q) {
  const t = q.toLowerCase().split(/\s+/).filter(Boolean);
  return PRODUCTS.filter((p) => {
    const hay = `${p.title} ${p.fits} ${p.desc} ${findCategory(p.category)?.cat.name}`.toLowerCase();
    return t.every((w) => hay.includes(w));
  });
}

export const waLink = (text) => `https://wa.me/${BUSINESS.whatsapp}?text=${encodeURIComponent(text)}`;