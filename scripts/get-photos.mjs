// Downloads free-licence Unsplash photos into public/images/.  Run:  npm run photos
// If a download is blocked, open the photo page, click Download, and save the file with the name below.
import { writeFile, mkdir } from "node:fs/promises";

const PHOTOS = {
  "hero.jpg": "7zWoum7qzsg",                // semi truck on a road (hero background)
  "freightliner-parts.jpg": "1yYQ9zbfLHc",  // white semi truck, chrome exhaust and grille
  "engine-parts.jpg": "DhdTsPeRbYE",        // semi truck exhaust stack and cab, close-up
  "tires.jpg": "ULgpggxIyKo",               // truck with large tires
  "trucks-row.jpg": "fP4OG67TVes",          // row of semi trucks (spare)
};

await mkdir("public/images", { recursive: true });
for (const [file, id] of Object.entries(PHOTOS)) {
  const url = `https://unsplash.com/photos/${id}/download?force=true&w=1600`;
  try {
    const res = await fetch(url, { redirect: "follow" });
    if (!res.ok || !(res.headers.get("content-type") || "").startsWith("image/")) throw new Error(`HTTP ${res.status}`);
    await writeFile(`public/images/${file}`, Buffer.from(await res.arrayBuffer()));
    console.log("saved", file);
  } catch (e) {
    console.log("FAILED", file, e.message, "-> download manually from https://unsplash.com/photos/" + id);
  }
}
